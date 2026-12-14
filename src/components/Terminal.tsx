import { useEffect, useRef, useState } from 'react';
import type { Content, Lang, TermLine } from '../i18n/ui';

interface Props {
  t: Content;
  onLang: (l: Lang) => void;
}

interface FullLine extends TermLine {
  key: number;
}

export default function Terminal({ t, onLang }: Props) {
  const [lines, setLines] = useState<FullLine[]>([]);
  const [input, setInput] = useState('');
  const historyRef = useRef<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const keyRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [t]);

  useEffect(() => {
    termRef.current?.scrollTo({ top: termRef.current.scrollHeight });
  }, [lines]);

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

  return (
    <div
      className="term" id="term" ref={termRef}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="bar">
        <span>hexcess@night-city:~</span>
        <span>bash</span>
      </div>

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
    </div>
  );
}
