
import { useState } from "react";
import "./App.css";

const languages = [
  { name: "English", code: "en-IN" },
  { name: "हिन्दी", code: "hi-IN" },
  { name: "தமிழ்", code: "ta-IN" },
  { name: "తెలుగు", code: "te-IN" },
  { name: "ಕನ್ನಡ", code: "kn-IN" },
  { name: "മലയാളം", code: "ml-IN" }
];

const examples = [
  "Someone called me saying my bank account will be blocked unless I share my OTP.",
  "I received a message asking me to click a link to update my KYC.",
  "A stranger sent me a UPI collect request and asked me to approve it.",
  "A caller claims to be from customer care and wants my bank details."
];

function analyzeRisk(message) {
  const text = message.toLowerCase();

  const rules = [
    { words: ["otp", "one time password"], points: 4, reason: "Someone is asking for your OTP." },
    { words: ["pin", "upi pin", "atm pin"], points: 4, reason: "Someone is requesting a confidential PIN." },
    { words: ["password", "cvv", "card number", "bank details"], points: 4, reason: "Someone is requesting sensitive banking information." },
    { words: ["kyc", "account blocked", "account will be blocked"], points: 3, reason: "Urgent account or KYC threats are common scam tactics." },
    { words: ["click the link", "unknown link", "short link"], points: 2, reason: "An unfamiliar link could lead to a fraudulent website." },
    { words: ["collect request", "approve payment", "receive money"], points: 2, reason: "Unexpected payment approval requests can be dangerous." },
    { words: ["prize", "lottery", "won money", "reward"], points: 2, reason: "Unexpected prizes and rewards can be used to trick people." },
    { words: ["urgent", "immediately", "right now", "within minutes"], points: 1, reason: "Pressure to act immediately is a warning sign." },
    { words: ["customer care", "bank officer", "police officer"], points: 1, reason: "A caller claiming official authority should be independently verified." }
  ];

  let score = 0;
  const reasons = [];

  rules.forEach(rule => {
    if (rule.words.some(word => text.includes(word))) {
      score += rule.points;
      reasons.push(rule.reason);
    }
  });

  let level = "Low";
  if (score >= 4) level = "High";
  else if (score >= 2) level = "Medium";

  if (!message.trim()) {
    return null;
  }

  if (reasons.length === 0) {
    reasons.push("No known warning pattern was identified in the description.");
  }

  return {
    level,
    score,
    reasons,
    advice: level === "High"
      ? "Do not share any OTP, PIN or password. Do not approve unexpected payment requests. Contact your bank using its official contact details."
      : level === "Medium"
      ? "Be careful. Do not click unfamiliar links or make unexpected payments. Verify the request through an official channel."
      : "Stay alert. Never share confidential banking details. Verify unexpected requests before taking action."
  };
}

export default function App() {
  const [language, setLanguage] = useState("en-IN");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice recognition is unavailable in this browser. Please use the text input below.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
      setError("");
    };

    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      setMessage(previous => previous ? previous + " " + transcript : transcript);
      setListening(false);
    };

    recognition.onerror = event => {
      setError("Voice recognition issue: " + event.error + ". Please try again or type your description.");
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognition.start();
  }

  function assessSituation() {
    if (!message.trim()) {
      setError("Please describe the suspicious situation first.");
      return;
    }

    const assessment = analyzeRisk(message);
    setResult(assessment);
    setError("");
    setHistory(previous => [
      { message, level: assessment.level, date: new Date().toLocaleTimeString() },
      ...previous
    ].slice(0, 5));
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      setError("Spoken responses are not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  function resetAssessment() {
    setMessage("");
    setResult(null);
    setError("");
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">S</span>
          <span>Suno<span>Suraksha</span></span>
        </a>
        <div className="nav-right">
          <span className="secure-label">● Your safety matters</span>
          <select value={language} onChange={e => setLanguage(e.target.value)}>
            {languages.map(item => (
              <option key={item.code} value={item.code}>{item.name}</option>
            ))}
          </select>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><span></span> DIGITAL SAFETY, MADE SIMPLE</div>
          <h1>Not sure if it's a scam?<br /><span>Just speak to us.</span></h1>
          <p>Tell us about a suspicious call, message or payment request. We'll help you understand the warning signs.</p>
        </section>

        <section className="workspace">
          <div className="input-card">
            <div className="card-heading">
              <div>
                <span className="step-label">STEP 01</span>
                <h2>What happened?</h2>
                <p>Describe the call, message or request in your own words.</p>
              </div>
              <span className="mic-small">◉</span>
            </div>

            <div className={`voice-area ${listening ? "active" : ""}`}>
              <button className={`mic-button ${listening ? "listening" : ""}`} onClick={startListening}>
                <span>{listening ? "◌" : "🎙"}</span>
              </button>
              <strong>{listening ? "Listening to you..." : "Tap to speak"}</strong>
              <span>{listening ? "Speak clearly in your selected language" : "You can speak naturally in your language"}</span>
              {listening && <div className="sound-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>}
            </div>

            <div className="or-divider"><span>OR TYPE YOUR DESCRIPTION</span></div>

            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="For example: Someone called me saying my bank account will be blocked unless I share my OTP..."
            />

            <div className="input-footer">
              <span>{message.length} characters</span>
              <button className="clear-button" onClick={resetAssessment}>Clear</button>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button className="analyze-button" onClick={assessSituation}>
              Analyse this situation <span>→</span>
            </button>

            <div className="privacy-note">🔒 Never enter actual OTPs, PINs, passwords or banking details.</div>
          </div>

          <div className="result-card">
            <span className="step-label">STEP 02</span>
            <h2>Your safety assessment</h2>
            {!result ? (
              <div className="empty-result">
                <div className="shield-art">🛡️</div>
                <h3>Your safety comes first.</h3>
                <p>Your assessment will appear here after you describe the situation.</p>
                <div className="empty-points">
                  <span>✓ Identify warning signs</span>
                  <span>✓ Understand possible risks</span>
                  <span>✓ Get practical safety advice</span>
                </div>
              </div>
            ) : (
              <div className="assessment">
                <div className={`risk-banner ${result.level.toLowerCase()}`}>
                  <span className="risk-symbol">{result.level === "High" ? "⚠" : result.level === "Medium" ? "!" : "✓"}</span>
                  <div>
                    <small>ASSESSED RISK LEVEL</small>
                    <h3>{result.level} Risk</h3>
                  </div>
                </div>
                <h3 className="section-heading">What we noticed</h3>
                <div className="reason-list">
                  {result.reasons.map((reason, index) => (
                    <div className="reason" key={index}><span>!</span>{reason}</div>
                  ))}
                </div>
                <div className="advice-box">
                  <span>YOUR NEXT STEPS</span>
                  <p>{result.advice}</p>
                  <button onClick={() => speak(result.advice)}>🔊 Listen to advice</button>
                </div>
                <button className="again-button" onClick={resetAssessment}>Start a new assessment ↗</button>
              </div>
            )}
            <div className="disclaimer">This is an experimental rule-based prototype, not guaranteed scam detection. Always verify suspicious requests through official channels.</div>
          </div>
        </section>

        <section className="examples-section">
          <div className="examples-heading">
            <div><span className="step-label">TRY A DEMO</span><h2>Not sure what to say?</h2></div>
            <p>Choose an example to test the assistant.</p>
          </div>
          <div className="example-grid">
            {examples.map((example, index) => (
              <button className="example-card" key={index} onClick={() => { setMessage(example); setResult(null); setError(""); }}>
                <span>0{index + 1}</span>
                <p>{example}</p>
                <b>Try this →</b>
              </button>
            ))}
          </div>
        </section>

        {history.length > 0 && (
          <section className="history-section">
            <h2>Recent assessments</h2>
            {history.map((item, index) => (
              <div className="history-item" key={index}>
                <span>{item.message}</span>
                <strong className={item.level.toLowerCase()}>{item.level}</strong>
                <small>{item.date}</small>
              </div>
            ))}
          </section>
        )}
      </main>

      <footer>
        <div className="brand"><span className="brand-icon">S</span> SunoSuraksha</div>
        <p>Listen carefully. Think safely. Stay protected.</p>
        <span>Built for a voice-first India · Prototype</span>
      </footer>
    </div>
  );
}
