import { useState, type ReactNode, type FormEvent } from "react";
import "./PasswordGate.css";

const PASSWORD = "oyuugi";
const SESSION_KEY = "next-grooove-2026-unlocked";

export default function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => {
    try { return sessionStorage.getItem(SESSION_KEY) === "1"; }
    catch { return false; }
  });
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== PASSWORD) {
      setError(true);
      return;
    }
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* storage unavailable */ }
    setPassword("");
    setUnlocked(true);
  };

  if (unlocked) return <>{children}</>;

  return (
    <main className="password-gate">
      <div className="password-gate-background" aria-hidden="true" />
      <header className="password-gate-title">
        <span>NEXT GROOOVE SHOWCASE 2027</span>
        <h1>OVERDRIVE</h1>
        <p>11th Anniversary</p>
      </header>
      <svg className="password-gate-road" viewBox="0 0 320 569" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="gate-road-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#55e9d2" stopOpacity="0" />
            <stop offset="1" stopColor="#55e9d2" />
          </linearGradient>
          <linearGradient id="gate-road-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffaf7b" stopOpacity="0" />
            <stop offset="1" stopColor="#ffaf7b" />
          </linearGradient>
        </defs>
        <line x1="158" y1="170" x2="30" y2="569" stroke="url(#gate-road-a)" strokeWidth="3" />
        <line x1="162" y1="170" x2="290" y2="569" stroke="url(#gate-road-b)" strokeWidth="3" />
      </svg>
      <form className="password-gate-form" onSubmit={submit}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>
        <h2>DIGITAL PAMPHLET</h2>
        <label htmlFor="pamphlet-password">パスワードを入力してください</label>
        <div className="password-gate-input">
          <input id="pamphlet-password" type={visible ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setError(false); }} placeholder="PASSWORD" autoComplete="current-password" autoCapitalize="none" spellCheck={false} required aria-invalid={error} aria-describedby={error ? "gate-error" : undefined} />
          <button type="button" onClick={() => setVisible(v => !v)} aria-label={visible ? "パスワードを隠す" : "パスワードを表示"} aria-pressed={visible}>{visible ? "HIDE" : "SHOW"}</button>
        </div>
        {error && <p id="gate-error" role="alert" className="password-gate-error">パスワードが違います。</p>}
        <button className="password-gate-enter" type="submit">ENTER <span aria-hidden="true">↗</span></button>
      </form>
    </main>
  );
}
