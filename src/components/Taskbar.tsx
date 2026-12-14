import { useEffect, useRef, useState } from 'react';
import { AppIcon } from './Icons';
import { APP_ORDER, languages, type AppId, type Content, type Lang } from '../i18n/ui';
import type { WinState } from '../os/useWindows';

interface Props {
  t: Content;
  lang: Lang;
  onLang: (l: Lang) => void;
  wins: WinState[];
  activeApp?: AppId;
  onApp: (app: AppId) => void;
  onOpen: (app: AppId) => void;
}

export default function Taskbar({ t, lang, onLang, wins, activeApp, onApp, onOpen }: Props) {
  const [now, setNow] = useState(() => new Date());
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(iv);
  }, []);

  // close the menu on any click outside it, or on Escape
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  const clock = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const pick = (app: AppId) => {
    setMenu(false);
    onOpen(app);
  };

  return (
    <div className="taskbar">
      <button
        className="tb-start"
        aria-haspopup="menu"
        aria-expanded={menu}
        onClick={() => setMenu((m) => !m)}
      >
        hexcess<em>_</em>
      </button>

      {menu && (
        <div className="startmenu" ref={menuRef} role="menu">
          {APP_ORDER.map((app) => (
            <button key={app} className="smitem" role="menuitem" onClick={() => pick(app)}>
              <AppIcon app={app} />
              <span>{t.apps[app].label}</span>
            </button>
          ))}
        </div>
      )}

      <div className="tb-apps">
        {APP_ORDER.filter((app) => wins.some((w) => w.app === app)).map((app) => {
          const w = wins.find((x) => x.app === app)!;
          const cls =
            'tb-app' +
            (w.min ? ' min' : '') +
            (app === activeApp ? ' active' : '');
          return (
            <button key={app} className={cls} onClick={() => onApp(app)}
              title={t.apps[app].title}>
              <AppIcon app={app} />
              <span>{t.apps[app].label}</span>
            </button>
          );
        })}
      </div>

      <div className="tb-right">
        <nav className="langs" aria-label="language">
          {(Object.keys(languages) as Lang[]).map((l) =>
            l === lang ? (
              <span key={l} className="cur" aria-current="true">{l.toUpperCase()}</span>
            ) : (
              <button key={l} className="langbtn" onClick={() => onLang(l)}>
                {l.toUpperCase()}
              </button>
            )
          )}
        </nav>
        <span className="tb-clock">{clock}</span>
      </div>
    </div>
  );
}
