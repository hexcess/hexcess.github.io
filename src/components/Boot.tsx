import { useEffect, useRef, useState } from 'react';

interface Props {
  lines: string[];
  onDone: () => void;
}

/** Fake kernel boot. Any key or click skips; reduced motion skips at once. */
export default function Boot({ lines, onDone }: Props) {
  const [n, setN] = useState(0);
  const doneRef = useRef(false);

  const finish = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onDone();
    }
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }
    const skip = () => finish();
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, []);

  useEffect(() => {
    if (doneRef.current) return;
    if (n < lines.length) {
      const t = setTimeout(() => setN(n + 1), 140);
      return () => clearTimeout(t);
    }
    const t = setTimeout(finish, 500);
    return () => clearTimeout(t);
  }, [n]);

  return (
    <div className="boot" onClick={finish} role="status">
      {lines.slice(0, n).map((l, i) => (
        <div key={i} className="line" dangerouslySetInnerHTML={{ __html: l }} />
      ))}
      <span className="cursor" />
    </div>
  );
}
