import { useEffect, useState } from 'react';
import { ui, languages, type Lang } from './i18n/ui';
import Terminal from './components/Terminal';
import GlyphRain from './components/GlyphRain';
import Reveal from './components/Reveal';

const STORE_KEY = 'hexcess-lang';

function initialLang(): Lang {
  const saved = localStorage.getItem(STORE_KEY);
  if (saved === 'en' || saved === 'pt') return saved;
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = ui[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.description);
    localStorage.setItem(STORE_KEY, lang);
  }, [lang, t]);

  return (
    <>
      <GlyphRain />
      <div className="wrap">
        <header className="top">
          <span className="id">hexcess<em>_</em></span>
          <span className="meta">
            <nav className="langs" aria-label="language">
              {(Object.keys(languages) as Lang[]).map((l) =>
                l === lang ? (
                  <span key={l} className="cur" aria-current="true">
                    {l.toUpperCase()}
                  </span>
                ) : (
                  <button key={l} className="langbtn" onClick={() => setLang(l)}>
                    {l.toUpperCase()}
                  </button>
                )
              )}
            </nav>
            <a className="gh" href="https://github.com/hexcess">github.com/hexcess</a>
          </span>
        </header>

        <Terminal t={t} lang={lang} onLang={setLang} />

        <Reveal>
          <h2>{t.whoamiHeading}</h2>
          {t.whoami.map((p, i) => (
            <p key={i} className="lede" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </Reveal>

        <Reveal>
          <h2>{t.focusHeading}</h2>
          <ul className="plain">
            {t.focus.map((f) => (
              <li key={f.k}>
                <span className="k">{f.k}</span>
                <span className="d">{f.d}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h2>{t.toolchainHeading}</h2>
          {t.toolchain.map((g) => (
            <div className="group" key={g.gk}>
              <div className="gk">{g.gk}</div>
              <div className="gv">{g.gv}</div>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <h2>{t.contactHeading}</h2>
          {t.contact.map((p, i) => (
            <p key={i} className="lede" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </Reveal>

        <footer>
          <span className="q">{t.footerQuote}</span>
          <span>{t.footerNote}</span>
        </footer>
      </div>
    </>
  );
}
