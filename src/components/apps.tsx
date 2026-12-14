import type { Content, Lang } from '../i18n/ui';

export function AboutApp({ t }: { t: Content }) {
  return (
    <>
      {t.whoami.map((p, i) => (
        <p key={i} className="lede" dangerouslySetInnerHTML={{ __html: p }} />
      ))}
      <p className="quote">{t.quote}</p>
    </>
  );
}

export function FocusApp({ t }: { t: Content }) {
  return (
    <>
      <h2>{t.focusHeading}</h2>
      <ul className="plain">
        {t.focus.map((f) => (
          <li key={f.k}>
            <span className="k">{f.k}</span>
            <span className="d">{f.d}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ToolchainApp({ t }: { t: Content }) {
  return (
    <>
      <h2>{t.toolchainHeading}</h2>
      {t.toolchain.map((g) => (
        <div className="group" key={g.gk}>
          <div className="gk">{g.gk}</div>
          <div className="gv">{g.gv}</div>
        </div>
      ))}
    </>
  );
}

export function WorkApp({ t }: { t: Content }) {
  return (
    <>
      <h2>blackwall-xs/</h2>
      <p className="lede">{t.work.desc}</p>
      <p className="lede">
        <a href="https://github.com/Blackwall-xs">{t.work.linkLabel}</a>
      </p>
      <p className="lede">
        {t.work.discord}: <a href="https://discord.gg/eeuYhcP3av">discord.gg/eeuYhcP3av</a>
      </p>
    </>
  );
}

export function ContactApp({ t }: { t: Content }) {
  return (
    <>
      <h2>{t.contactHeading}</h2>
      {t.contact.map((p, i) => (
        <p key={i} className="lede" dangerouslySetInnerHTML={{ __html: p }} />
      ))}
    </>
  );
}

interface SettingsProps {
  t: Content;
  lang: Lang;
  onLang: (l: Lang) => void;
  rain: boolean;
  onRain: (v: boolean) => void;
}

export function SettingsApp({ t, lang, onLang, rain, onRain }: SettingsProps) {
  return (
    <>
      <h2>{t.settings.heading}</h2>
      <div className="setrow">
        <span>{t.settings.lang}</span>
        <span className="setval">
          <button
            className={'setbtn' + (lang === 'en' ? ' on' : '')}
            onClick={() => onLang('en')}>EN</button>
          <button
            className={'setbtn' + (lang === 'pt' ? ' on' : '')}
            onClick={() => onLang('pt')}>PT</button>
        </span>
      </div>
      <div className="setrow">
        <span>{t.settings.rain}</span>
        <span className="setval">
          <button
            className={'setbtn' + (rain ? ' on' : '')}
            onClick={() => onRain(true)}>ON</button>
          <button
            className={'setbtn' + (!rain ? ' on' : '')}
            onClick={() => onRain(false)}>OFF</button>
        </span>
      </div>
    </>
  );
}
