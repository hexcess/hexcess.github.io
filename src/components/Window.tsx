import { useRef, type ReactNode } from 'react';
import { AppIcon } from './Icons';
import type { Geometry, WinState } from '../os/useWindows';
import type { AppId } from '../i18n/ui';

interface Props {
  w: WinState;
  app: AppId;
  title: string;
  mobile: boolean;
  active: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
  onGeom: (g: Geometry, pre: Geometry | null) => void;
  children: ReactNode;
}


export default function Window({
  w, app, title, mobile, active,
  onFocus, onClose, onMinimize, onMove, onResize, onGeom, children,
}: Props) {
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const rs = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null);

  const taskH = () =>
    (document.querySelector('.taskbar') as HTMLElement | null)?.offsetHeight ?? 52;
  const areaH = () => window.innerHeight - taskH();

  if (w.min) return null;

  const startDrag = (e: React.PointerEvent) => {
    if (mobile) return;
    // let the titlebar buttons receive their clicks: no capture on them
    if ((e.target as HTMLElement).closest('button')) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { dx: e.clientX - w.x, dy: e.clientY - w.y };
  };

  const moveDrag = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const maxX = window.innerWidth - 140;
    const maxY = window.innerHeight - 110;
    onMove(
      Math.max(-80, Math.min(maxX, e.clientX - drag.current.dx)),
      Math.max(0, Math.min(maxY, e.clientY - drag.current.dy))
    );
  };

  const endDrag = () => {
    drag.current = null;
  };

  const toggleMax = () => {
    if (w.pre) onGeom(w.pre, null);
    else onGeom({ x: 0, y: 0, w: window.innerWidth, h: areaH() },
      { x: w.x, y: w.y, w: w.w, h: w.h });
  };

  const startResize = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (mobile) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    rs.current = { sx: e.clientX, sy: e.clientY, w: w.w, h: w.h };
  };
  const moveResize = (e: React.PointerEvent) => {
    if (!rs.current) return;
    onResize(rs.current.w + (e.clientX - rs.current.sx), rs.current.h + (e.clientY - rs.current.sy));
  };

  return (
    <div
      className={`win${active ? ' active' : ''}`}
        data-app={app}
        style={{ left: w.x, top: w.y, width: w.w, height: w.h, zIndex: 20 + w.z }}
        role="dialog"
        aria-label={title}
        onPointerDown={onFocus}
      >
        <div className="winbar" onPointerDown={startDrag} onPointerMove={moveDrag}
          onPointerUp={endDrag} onPointerCancel={endDrag} onDoubleClick={toggleMax}>
          <span className="wintitle"><AppIcon app={app} /><span>{title}</span></span>
          <span className="winbtns">
            <button className="winbtn" aria-label="minimize"
              onClick={(e) => { e.stopPropagation(); onMinimize(); }}>–</button>
            <button className="winbtn close" aria-label="close"
              onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
          </span>
        </div>
        <div className="winbody">{children}</div>
        {!mobile && (
          <div className="winsize" aria-hidden="true"
        onPointerDown={startResize} onPointerMove={moveResize}
        onPointerUp={() => { rs.current = null; }}
        onPointerCancel={() => { rs.current = null; }} />
      )}
    </div>
  );
}
