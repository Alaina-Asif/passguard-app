import { useState, useCallback } from "react";
import "./App.css";

const CHECKS = [
  { id: "length",    label: "At least 8 characters",         test: (p) => p.length >= 8 },
  { id: "upper",     label: "Uppercase letter (A-Z)",         test: (p) => /[A-Z]/.test(p) },
  { id: "lower",     label: "Lowercase letter (a-z)",         test: (p) => /[a-z]/.test(p) },
  { id: "number",    label: "Contains a number (0-9)",        test: (p) => /[0-9]/.test(p) },
  { id: "special",   label: "Special character (!@#$...)",    test: (p) => /[^A-Za-z0-9]/.test(p) },
  { id: "long",      label: "12+ characters (stronger)",      test: (p) => p.length >= 12 },
  { id: "norepeat",  label: "No repeated chars (aaa)",        test: (p) => !/(.)\1{2,}/.test(p) },
  { id: "nosequence",label: "No sequences (123, abc)",        test: (p) => !/(?:012|123|234|345|456|567|678|789|abc|bcd|cde|def)/i.test(p) },
];

const LEVELS = [
  { label: "Very Weak",  color: "#ef4444", width: "12%",  time: "instantly"     },
  { label: "Weak",       color: "#f97316", width: "28%",  time: "a few minutes" },
  { label: "Fair",       color: "#eab308", width: "50%",  time: "a few hours"   },
  { label: "Strong",     color: "#22c55e", width: "75%",  time: "months"        },
  { label: "Very Strong",color: "#8b5cf6", width: "100%", time: "centuries"     },
];

const CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}";

function generatePassword(length = 16) {
  return Array.from({ length }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join("");
}

export default function App() {
  const [password, setPassword]   = useState("");
  const [visible,  setVisible]    = useState(false);
  const [copied,   setCopied]     = useState(false);
  const [genLen,   setGenLen]     = useState(16);

  const passed  = CHECKS.filter((c) => c.test(password)).length;
  const score   = Math.min(Math.floor((passed / CHECKS.length) * 5), 4);
  const level   = LEVELS[score];

  const handleGenerate = useCallback(() => {
    const pwd = generatePassword(genLen);
    setPassword(pwd);
    setCopied(false);
  }, [genLen]);

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="wrapper">
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />

      <div className="card">
        <h1 className="title">PassGuard 🔐</h1>
        <p className="subtitle">Check strength & generate secure passwords</p>

        {/* input */}
        <div className="input-row">
          <input
            className="pwd-input"
            type={visible ? "text" : "password"}
            placeholder="Type or generate a password..."
            value={password}
            onChange={(e) => { setPassword(e.target.value); setCopied(false); }}
          />
          <button className="icon-btn" onClick={() => setVisible(!visible)} title="Toggle visibility">
            {visible ? "🙈" : "👁️"}
          </button>
          <button className="icon-btn" onClick={handleCopy} title="Copy">
            {copied ? "✅" : "📋"}
          </button>
        </div>

        {/* strength bar */}
        {password && (
          <div className="strength-section">
            <div className="strength-header">
              <span className="strength-label">Strength</span>
              <span className="strength-tag" style={{ color: level.color }}>{level.label}</span>
            </div>
            <div className="strength-track">
              <div className="strength-fill" style={{ width: level.width, background: level.color }} />
            </div>
            <p className="crack-time">⏱ Estimated crack time: <strong style={{ color: level.color }}>{level.time}</strong></p>
          </div>
        )}

        {/* criteria */}
        <div className="criteria-grid">
          {CHECKS.map((c) => {
            const ok = password ? c.test(password) : false;
            return (
              <div key={c.id} className={`criteria-item ${ok ? "ok" : "fail"}`}>
                <span className="crit-icon">{ok ? "✅" : "❌"}</span>
                <span className="crit-text">{c.label}</span>
              </div>
            );
          })}
        </div>

        {/* generator */}
        <div className="generator-box">
          <h3 className="gen-title">⚡ Password Generator</h3>
          <div className="gen-row">
            <label className="gen-label">Length: <strong>{genLen}</strong></label>
            <input
              type="range" min="8" max="32"
              value={genLen}
              onChange={(e) => setGenLen(Number(e.target.value))}
              className="range-input"
            />
          </div>
          <button className="gen-btn" onClick={handleGenerate}>Generate Password</button>
        </div>
      </div>
    </div>
  );
}
