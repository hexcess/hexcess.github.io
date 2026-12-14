import { useCallback, useEffect, useRef, useState } from 'react';
import { APP_ORDER, type AppId } from '../i18n/ui';

export interface WinState {
  id: number;
  app: AppId;
  x: number;
  y: number;
  z: number;
  min: boolean;
}

const STORE_KEY = 'hexcess-wins';

const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

const cascade = (i: number) => ({
  x: clamp(90 + i * 34, 8, Math.max(8, window.innerWidth - 280)),
  y: clamp(70 + i * 30, 8, Math.max(8, window.innerHeight - 220)),
});

function load(): WinState[] {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      // first visit: the about window is already open
      return [{ id: 1, app: 'about', ...cascade(0), z: 1, min: false }];
    }
    const arr = JSON.parse(raw) as { app: AppId; min: boolean }[];
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((w) => APP_ORDER.includes(w.app))
      .map((w, i) => ({ id: i, app: w.app, ...cascade(i), z: i, min: !!w.min }));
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
      return ws.map((x) =>
        x.id === id ? { ...x, z: top + 1, min: false } : x
      );
    });
  }, []);

  const open = useCallback((app: AppId) => {
    setWins((ws) => {
      const ex = ws.find((w) => w.app === app);
      if (ex) {
        const top = Math.max(...ws.map((w) => w.z));
        return ws.map((w) =>
          w.app === app ? { ...w, z: top + 1, min: false } : w
        );
      }
      const i = ws.length;
      return [
        ...ws,
        { id: idRef.current++, app, ...cascade(i), z: ++zRef.current, min: false },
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

  return { wins, open, close, minimize, focus, move };
}
