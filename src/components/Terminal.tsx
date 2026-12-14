import { useEffect, useRef, useState } from 'react';
import type { Content, Lang, TermLine } from '../i18n/ui';

interface Props {
  t: Content;
  lang: Lang;
  onLang: (l: Lang) => void;
}

interface FullLine extends TermLine {
  key: number;
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** plain text of a trusted local HTML line, for the typing effect */
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

export default function Terminal({ t, lang, onLang }: Props) {
  const [bootIdx, setBootIdx] = useState(0);
  const [bootPos, setBootPos] = useState(0);
  const [booted, setBooted] = useState(false);
  const [lines, setLines] = useState<FullLine[]>([]);
  const [input, setInput] = useState('');
  const historyRef = useRef<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const keyRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const termRef = useRef<HTMLDivElement>(null);
  const skippedRef = useRef(false);

  // boot typing
  useEffect(() => {
    if (prefersReducedMotion()) {
      setBootIdx(t.boot.length);
      setBooted(true);
      return;
    }
    skippedRef.current = false;
    setBootIdx(0);
    setBootPos(0);
    setBooted(false);
    let li = 0, pos = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (skippedRef.current) return;
      if (li >= t.boot.length) {
        setBootIdx(t.boot.length);
        setBooted(true);
        return;
      }
      pos++;
      if (pos > plain(t.boot[li].html).length) {
        li++; pos = 0;
        setBootIdx(li);
        setBootPos(0);
        timer = setTimeout(tick, 70);
        return;
      }
      setBootIdx(li);
      setBootPos(pos);
      timer = setTimeout(tick, 9);
    };
    timer = setTimeout(tick, 350);
    const skip = () => { skippedRef.current = true; setBootIdx(t.boot.length); setBooted(true); };
    const el = termRef.current;
    el?.addEventListener('click', skip);
    window.addEventListener('keydown', skip);
    return () => {
      clearTimeout(timer);
      el?.removeEventListener('click', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [t, lang]);

  // focus the input once booting is done
  useEffect(() => {
    if (booted) inputRef.current?.focus();
  }, [booted]);

  // keep the last line in view
  useEffect(() => {
    termRef.current?.scrollTo({ top: termRef.current.scrollHeight });
  }, [lines, bootIdx, bootPos]);

  const push = (cls: TermLine['cls'], html: string) =>
    setLines((ls) => [...ls, { cls, html, key: keyRef.current++ }]);

  const exec = (raw: string) => {
    const cmd = raw.trim().replace(/\s+/g, ' ').toLowerCase();
    push('cmd', `<span class="p">$</span> ${cmd}`);
    if (!cmd) return;
    historyRef.current.push(cmd);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }
    if (cmd === 'help') {
      t.help.forEach((l) => push('out', l));
      return;
    }
    if (cmd === 'sudo' || cmd.startsWith('sudo ')) {
      push('out', t.sudo);
      return;
    }
    if (cmd === 'lang' || cmd.startsWith('lang ')) {
      const arg = cmd.split(' ')[1];
      if (arg === 'en' || arg === 'pt') {
        push('out', t.langSet(arg));
        setTimeout(() => onLang(arg), 300);
      } else {
        push('out', t.langUsage);
      }
      return;
    }
    const def = t.commands.find(
      (c) => c.cmd === cmd || c.cmd.split(' ')[0] === cmd
    );
    if (def) {
      def.output.forEach((l) => push('out', l));
    } else {
      push('err', t.unknownCmd(cmd));
      push('out', t.unknownHint);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      exec(input);
      setInput('');
      setHistIdx(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const h = historyRef.current;
      if (h.length === 0) return;
      const i = histIdx < 0 ? h.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(i);
      setInput(h[i]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const h = historyRef.current;
      if (histIdx < 0) return;
      const i = histIdx + 1;
      if (i >= h.length) {
        setHistIdx(-1);
        setInput('');
      } else {
        setHistIdx(i);
        setInput(h[i]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const showBoot = !booted && bootIdx < t.boot.length;

  return (
    <div
      className="term" id="term" ref={termRef}
      onClick={() => booted && inputRef.current?.focus()}
    >
      <div className="bar">
        <span>hexcess@night-city:~</span>
        <span>bash</span>
      </div>

      {showBoot && (
        <>
          {t.boot.slice(0, bootIdx).map((l, i) => (
            <div key={`b${i}`} className={`line ${l.cls}`}
              dangerouslySetInnerHTML={{ __html: l.html }} />
          ))}
          {bootIdx < t.boot.length && (
            <div className={`line ${t.boot[bootIdx].cls}`}>
              {plain(t.boot[bootIdx].html).slice(0, bootPos)}
              <span className="cursor" />
            </div>
          )}
        </>
      )}

      {booted && (
        <>
          {lines.map((l) => (
            <div key={l.key} className={`line ${l.cls}`}
              dangerouslySetInnerHTML={{ __html: l.html }} />
          ))}
          <div className="line inrow">
            <span className="cmd p">{t.prompt}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder={t.bootHint}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-label="terminal input"
            />
          </div>
        </>
      )}
    </div>
  );
}
