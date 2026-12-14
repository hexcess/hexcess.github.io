import { useEffect, useState } from 'react';
import { APP_ORDER, ui, type AppId, type Lang } from './i18n/ui';
import { useWindows } from './os/useWindows';
import Boot from './components/Boot';
import GlyphRain from './components/GlyphRain';
import Window from './components/Window';
import Taskbar from './components/Taskbar';
import { AppIcon } from './components/Icons';
import Terminal from './components/Terminal';
import {
  AboutApp, ContactApp, FocusApp, SettingsApp, ToolchainApp, WorkApp,
} from './components/apps';

const LANG_KEY = 'hexcess-lang';
const RAIN_KEY = 'hexcess-rain';

function initialLang(): Lang {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === 'en' || saved === 'pt') return saved;
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [lang, setLang] = useState<Lang>(initialLang);
  const [rain, setRain] = useState(() => localStorage.getItem(RAIN_KEY) !== '0');
  const [mobile, setMobile] = useState(
    () => window.matchMedia('(max-width: 34rem)').matches
  );
  const t = ui[lang];
  const { wins, open, close, minimize, focus, move, resize, setGeom } = useWindows();

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.description);
    localStorage.setItem(LANG_KEY, lang);
  }, [lang, t]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 34rem)');
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // the OS never scrolls: kill restored page scroll (html and body) for good
  useEffect(() => {
    const reset = () => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    reset();
    document.addEventListener('scroll', reset, true);
    return () => document.removeEventListener('scroll', reset, true);
  }, []);

  const setRainPersist = (v: boolean) => {
    setRain(v);
    localStorage.setItem(RAIN_KEY, v ? '1' : '0');
  };

  const active = [...wins].filter((w) => !w.min).sort((a, b) => b.z - a.z)[0];

  const onApp = (app: AppId) => {
    const w = wins.find((x) => x.app === app);
    if (w && !w.min && active && active.app === app) minimize(w.id);
    else open(app);
  };

  const body = (app: AppId) => {
    switch (app) {
      case 'terminal':
        return <Terminal t={t} onLang={setLang} />;
      case 'about':
        return <AboutApp t={t} />;
      case 'focus':
        return <FocusApp t={t} />;
      case 'toolchain':
        return <ToolchainApp t={t} />;
      case 'work':
        return <WorkApp t={t} />;
      case 'contact':
        return <ContactApp t={t} />;
      case 'settings':
        return (
          <SettingsApp
            t={t} lang={lang} onLang={setLang} rain={rain} onRain={setRainPersist}
          />
        );
    }
  };

  if (!booted) {
    return <Boot lines={t.boot} onDone={() => setBooted(true)} />;
  }

  return (
    <>
      {rain && <GlyphRain />}
      <div className="desktop">
        <div className="icons">
          {APP_ORDER.map((app) => (
            <button key={app} className="icon" onClick={() => open(app)}>
              <AppIcon app={app} />
              <span>{t.apps[app].label}</span>
            </button>
          ))}
        </div>

        {wins.map((w) => (
          <Window
            key={w.id}
            w={w}
            app={w.app}
            title={t.apps[w.app].title}
            mobile={mobile}
            active={active?.id === w.id}
            onFocus={() => focus(w.id)}
            onClose={() => close(w.id)}
            onMinimize={() => minimize(w.id)}
            onMove={(x, y) => move(w.id, x, y)}
            onResize={(ww, hh) => resize(w.id, ww, hh)}
            onGeom={(g, pre) => setGeom(w.id, g, pre)}
          >
            {body(w.app)}
          </Window>
        ))}

        <Taskbar
          t={t} lang={lang} onLang={setLang}
          wins={wins} activeApp={active?.app} onApp={onApp} onOpen={open}
        />
      </div>
    </>
  );
}
