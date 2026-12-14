import { useCallback, useEffect, useRef, useState } from 'react';
import { APP_ORDER, type AppId } from '../i18n/ui';

export interface Geometry {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WinState extends Geometry {
  id: number;
  app: AppId;
  z: number;
  min: boolean;
  /** geometry to restore when un-snapping / un-maximizing */
  pre: Geometry | null;
}

const STORE_KEY = 'hexcess-wins';
const TASKBAR_H = 56;

/** preferred floating size per app */
export const DEFAULT_SIZE: Record<AppId, { w: number; h: number }> = {
  terminal: { w: 680, h: 520 },
  about: { w: 560, h: 420 },
  focus: { w: 580, h: 470 },
  toolchain: { w: 520, h: 370 },
  work: { w: 540, h: 340 },
  contact: { w: 520, h: 320 },
  settings: { w: 440, h: 300 },
};

const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

const clampSize = (app: AppId) => ({
  w: Math.max(280, Math.min(DEFAULT_SIZE[app].w, window.innerWidth - 16)),
  h: Math.max(200, Math.min(DEFAULT_SIZE[app].h, window.innerHeight - TASKBAR_H - 16)),
});

/** first free spot so a new window never spawns on top of another one */
function findSpot(ws: WinState[], w: number, h: number): { x: number; y: number } {
  const maxX = window.innerWidth - w - 8;
  const maxY = window.innerHeight - TASKBAR_H - h - 8;
  if (maxX < 8 || maxY < 8) return { x: 8, y: 8 };
  const hits = (o: WinState, x: number, y: number) =>
    !o.min && x < o.x + o.w && x + w > o.x && y < o.y + o.h && y + h > o.y;
  for (let y = 8; y <= maxY; y += 44) {
    for (let x = 8; x <= maxX; x += 44) {
      if (!ws.some((o) => hits(o, x, y))) return { x, y };
    }
  }
  // no free slot: fall back to a cascade offset
  const i = ws.length;
  return { x: clamp(90 + i * 34, 8, maxX), y: clamp(70 + i * 30, 8, maxY) };
}

function load(): WinState[] {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    let defs: { app: AppId; min: boolean }[];
    if (!raw) {
      defs = [{ app: 'about', min: false }]; // first visit
    } else {
      const arr = JSON.parse(raw) as { app: AppId; min: boolean }[];
      if (!Array.isArray(arr)) return [];
      defs = arr.filter((w) => APP_ORDER.includes(w.app));
    }
    const out: WinState[] = [];
    defs.forEach((d, i) => {
      const size = clampSize(d.app);
      const spot = out.length
        ? findSpot(out, size.w, size.h)
        : { x: 90, y: 70 };
      out.push({
        id: i + 1, app: d.app,
        ...spot, w: size.w, h: size.h,
        z: i, min: !!d.min, pre: null,
      });
    });
    return out;
  } catch {
    return [];
  }
}

export function useWindows() {
  const [wins, setWins] = useState<WinState[]>(load);
  const zRef = useRef(0);
  const idRef = useRef(100);

  useEffect(() => {
    localStorage.setItem(
      STORE_KEY,
      JSON.stringify(wins.map((w) => ({ app: w.app, min: w.min })))
    );
  }, [wins]);

  const focus = useCallback((id: number) => {
    setWins((ws) => {
      const w = ws.find((x) => x.id === id);
      if (!w) return ws;
      const top = Math.max(...ws.map((x) => x.z));
      if (w.z === top && !w.min) return ws;
      return ws.map((x) => (x.id === id ? { ...x, z: top + 1, min: false } : x));
    });
  }, []);

  const open = useCallback((app: AppId) => {
    setWins((ws) => {
      const ex = ws.find((w) => w.app === app);
      if (ex) {
        const top = Math.max(...ws.map((w) => w.z));
        return ws.map((w) => (w.app === app ? { ...w, z: top + 1, min: false } : w));
      }
      const size = clampSize(app);
      const spot = findSpot(ws, size.w, size.h);
      return [
        ...ws,
        { id: idRef.current++, app, ...spot, w: size.w, h: size.h, z: ++zRef.current, min: false, pre: null },
      ];
    });
  }, []);

  const close = useCallback((id: number) => {
    setWins((ws) => ws.filter((w) => w.id !== id));
  }, []);

  const minimize = useCallback((id: number) => {
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, min: true } : w)));
  }, []);

  const move = useCallback((id: number, x: number, y: number) => {
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const resize = useCallback((id: number, w: number, h: number) => {
    setWins((ws) =>
      ws.map((x) =>
        x.id === id
          ? { ...x, w: clamp(w, 280, window.innerWidth - 8), h: clamp(h, 200, window.innerHeight - TASKBAR_H - 8) }
          : x
      )
    );
  }, []);

  const setGeom = useCallback(
    (id: number, g: Geometry, pre: Geometry | null) => {
      setWins((ws) => ws.map((x) => (x.id === id ? { ...x, ...g, pre } : x)));
    },
    []
  );

  return { wins, open, close, minimize, focus, move, resize, setGeom };
}
