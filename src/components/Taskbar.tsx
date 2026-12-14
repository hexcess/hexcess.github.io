import { useEffect, useState } from 'react';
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
}

export default function Taskbar({ t, lang, onLang, wins, activeApp, onApp }: Props) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(iv);
  }, []);

  const clock = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="taskbar">
      <span className="tb-logo">hexcess<em>_</em></span>
      <div className="tb-apps">
        {APP_ORDER.map((app) => {
          const w = wins.find((x) => x.app === app);
          const cls =
            'tb-app' +
            (w ? ' open' : '') +
            (app === activeApp ? ' active' : '');
          return (
            <button key={app} className={cls} onClick={() => onApp(app)}>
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
