import { useRef, type ReactNode } from 'react';
import { AppIcon } from './Icons';
import type { WinState } from '../os/useWindows';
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
  children: ReactNode;
}

export default function Window({
  w, app, title, mobile, active,
  onFocus, onClose, onMinimize, onMove, children,
}: Props) {
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  if (w.min) return null;

  const start = (e: React.PointerEvent) => {
    if (mobile) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { dx: e.clientX - w.x, dy: e.clientY - w.y };
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const maxX = window.innerWidth - 140;
    const maxY = window.innerHeight - 110;
    onMove(
      Math.max(-80, Math.min(maxX, e.clientX - drag.current.dx)),
      Math.max(0, Math.min(maxY, e.clientY - drag.current.dy))
    );
  };
  const end = () => { drag.current = null; };

  return (
    <div
      className={`win${active ? ' active' : ''}`}
      data-app={app}
      style={{ left: w.x, top: w.y, zIndex: 20 + w.z }}
      role="dialog"
      aria-label={title}
      onPointerDown={onFocus}
    >
      <div className="winbar" onPointerDown={start} onPointerMove={move}
        onPointerUp={end} onPointerCancel={end}>
        <span className="wintitle"><AppIcon app={app} /><span>{title}</span></span>
        <span className="winbtns">
          <button className="winbtn" aria-label="minimize"
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}>–</button>
          <button className="winbtn close" aria-label="close"
            onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
        </span>
      </div>
      <div className="winbody">{children}</div>
    </div>
  );
}
