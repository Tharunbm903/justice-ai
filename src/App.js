import { useState, useEffect, useRef } from "react";

const FEATURES = [
  {
    icon: "⚖️",
    title: "Document Analyzer",
    desc: "Upload any legal document and get plain-language explanations instantly.",
    key: "analyze",
  },
  {
    icon: "💬",
    title: "Legal Chat",
    desc: "Ask any legal question and receive guided, structured legal advice.",
    key: "chat",
  },
  {
    icon: "📝",
    title: "Response Generator",
    desc: "Generate professional legal letters and responses in seconds.",
    key: "draft",
  },
  {
    icon: "🔍",
    title: "Know Your Rights",
    desc: "Instantly look up rights by topic: tenant, labor, family, criminal.",
    key: "rights",
  },
];

const TOPICS = ["Tenant Rights", "Labor Law", "Family Law", "Criminal Law", "Contract Disputes", "Immigration"];

function Navbar({ active, setActive }) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(10,10,18,0.92)", backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(212,175,55,0.18)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2.5rem", height: "64px"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <span style={{ fontSize: "1.6rem" }}>⚖️</span>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", color: "#D4AF37", letterSpacing: "0.04em", fontWeight: 700 }}>
          JusticeAI
        </span>
      </div>
      <div style={{ display: "flex", gap: "0.3rem" }}>
        {["Home", "Analyze", "Chat", "Draft", "Rights"].map(tab => (
          <button key={tab} onClick={() => setActive(tab.toLowerCase())}
            style={{
              background: active === tab.toLowerCase() ? "rgba(212,175,55,0.15)" : "transparent",
              border: active === tab.toLowerCase() ? "1px solid rgba(212,175,55,0.5)" : "1px solid transparent",
              color: active === tab.toLowerCase() ? "#D4AF37" : "#aaa",
              borderRadius: "6px", padding: "0.38rem 1rem",
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem",
              transition: "all 0.2s"
            }}>
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Hero({ setActive }) {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,175,55,0.12) 0%, transparent 70%), #0A0A12",
      padding: "6rem 2rem 4rem",
      position: "relative", overflow: "hidden"
    }}>
      {/* Decorative lines */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none"
      }} />

      <div style={{
        display: "inline-block", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.35)",
        borderRadius: "100px", padding: "0.3rem 1.1rem", marginBottom: "1.8rem",
        fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#D4AF37", letterSpacing: "0.1em", textTransform: "uppercase"
      }}>
        AI-Powered Legal Assistance
      </div>

      <h1 style={{
        fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)",
        color: "#F5F0E8", textAlign: "center", lineHeight: 1.1,
        maxWidth: "820px", marginBottom: "1.5rem", fontWeight: 700
      }}>
        Legal Help for{" "}
        <span style={{
          background: "linear-gradient(135deg, #D4AF37, #F5D76E)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>Everyone</span>,<br />Not Just the Wealthy
      </h1>

      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "1.15rem", color: "#9090A8",
        maxWidth: "560px", textAlign: "center", lineHeight: 1.75, marginBottom: "2.8rem"
      }}>
        Millions face legal battles alone. JusticeAI uses artificial intelligence to analyze documents,
        answer legal questions, and draft responses — free and accessible to all.
      </p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => setActive("chat")}
          style={{
            background: "linear-gradient(135deg, #D4AF37, #B8941E)", color: "#0A0A12",
            border: "none", borderRadius: "8px", padding: "0.85rem 2.2rem",
            fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 700,
            cursor: "pointer", boxShadow: "0 4px 24px rgba(212,175,55,0.35)", transition: "transform 0.15s"
          }}
          onMouseOver={e => e.target.style.transform = "translateY(-2px)"}
          onMouseOut={e => e.target.style.transform = "translateY(0)"}>
          Ask Legal Question →
        </button>
        <button onClick={() => setActive("analyze")}
          style={{
            background: "transparent", color: "#D4AF37",
            border: "1px solid rgba(212,175,55,0.45)", borderRadius: "8px", padding: "0.85rem 2.2rem",
            fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 600,
            cursor: "pointer", transition: "all 0.15s"
          }}
          onMouseOver={e => { e.target.style.background = "rgba(212,175,55,0.08)"; }}
          onMouseOut={e => { e.target.style.background = "transparent"; }}>
          Analyze Document
        </button>
      </div>

      {/* Stats */}
      <div style={{
        display: "flex", gap: "3rem", marginTop: "5rem", flexWrap: "wrap", justifyContent: "center"
      }}>
        {[["80%", "Can't afford lawyers"], ["4.2B", "Without legal access"], ["Free", "Always & Forever"]].map(([stat, label]) => (
          <div key={stat} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#D4AF37", fontWeight: 700 }}>{stat}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#666", marginTop: "0.25rem" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Features grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1.2rem", marginTop: "5rem", width: "100%", maxWidth: "900px"
      }}>
        {FEATURES.map(f => (
          <div key={f.key}
            style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.12)",
              borderRadius: "12px", padding: "1.5rem", cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseOver={e => { e.currentTarget.style.background = "rgba(212,175,55,0.06)"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.35)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.12)"; }}>
            <div style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>{f.icon}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "#F5F0E8", marginBottom: "0.4rem" }}>{f.title}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#777", lineHeight: 1.6 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I'm your AI legal assistant. Ask me any legal question — tenant disputes, employment issues, contracts, family law, and more. I'm here to help you understand your rights." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are JusticeAI, an expert AI legal assistant helping low-income individuals understand their legal rights and situations. 
You provide clear, accessible legal information in plain language. 
Always:
- Explain legal concepts simply
- Mention relevant rights the user may have
- Suggest practical next steps
- Recommend consulting a real lawyer for serious matters
- Be empathetic and supportive
Never provide specific legal advice that requires a licensed attorney. Always clarify you provide legal information, not legal advice.`,
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection error. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <PageWrapper title="Legal Chat Assistant" subtitle="Ask any legal question in plain language">
      <div style={{
        display: "flex", flexDirection: "column", height: "520px",
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,175,55,0.15)",
        borderRadius: "16px", overflow: "hidden"
      }}>
        <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start"
            }}>
              <div style={{
                maxWidth: "75%", padding: "0.85rem 1.2rem", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: m.role === "user" ? "linear-gradient(135deg, #D4AF37, #B8941E)" : "rgba(255,255,255,0.05)",
                color: m.role === "user" ? "#0A0A12" : "#D0CCBB",
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.65,
                border: m.role === "assistant" ? "1px solid rgba(212,175,55,0.12)" : "none"
              }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: "0.4rem", padding: "0.85rem 1.2rem", width: "fit-content" }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: "8px", height: "8px", borderRadius: "50%", background: "#D4AF37",
                  animation: `bounce 1.2s ${i * 0.2}s infinite`
                }} />
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div style={{
          padding: "1rem 1.2rem", borderTop: "1px solid rgba(212,175,55,0.12)",
          display: "flex", gap: "0.75rem", background: "rgba(10,10,18,0.6)"
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask about tenant rights, employment, contracts..."
            style={{
              flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,175,55,0.2)",
              borderRadius: "8px", padding: "0.75rem 1rem", color: "#F5F0E8",
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", outline: "none"
            }}
          />
          <button onClick={sendMessage} disabled={loading}
            style={{
              background: "linear-gradient(135deg, #D4AF37, #B8941E)", color: "#0A0A12",
              border: "none", borderRadius: "8px", padding: "0.75rem 1.4rem",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, cursor: "pointer",
              opacity: loading ? 0.6 : 1
            }}>
            Send
          </button>
        </div>
      </div>
      <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-8px)} }`}</style>
    </PageWrapper>
  );
}

function AnalyzePage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are JusticeAI, a legal document analyst. When given legal text, explain it in simple plain English. Break down: 1) What this document is about, 2) Key obligations/rights, 3) Important clauses to watch out for, 4) Plain-language summary. Be concise, clear, and helpful for non-lawyers.",
          messages: [{ role: "user", content: `Please analyze this legal document/text:\n\n${text}` }]
        })
      });
      const data = await res.json();
      setResult(data.content?.[0]?.text || "Could not analyze. Try again.");
    } catch { setResult("Connection error. Please try again."); }
    setLoading(false);
  };

  return (
    <PageWrapper title="Document Analyzer" subtitle="Paste legal text and get a plain-English explanation">
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Paste your legal document, contract, notice, or any legal text here..."
          rows={8}
          style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "12px", padding: "1.2rem", color: "#F5F0E8",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.7,
            resize: "vertical", outline: "none", width: "100%", boxSizing: "border-box"
          }}
        />
        <button onClick={analyze} disabled={loading || !text.trim()}
          style={{
            background: "linear-gradient(135deg, #D4AF37, #B8941E)", color: "#0A0A12",
            border: "none", borderRadius: "8px", padding: "0.9rem",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "1rem",
            cursor: "pointer", opacity: loading || !text.trim() ? 0.6 : 1
          }}>
          {loading ? "Analyzing..." : "⚖️ Analyze Document"}
        </button>
        {result && (
          <div style={{
            background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "12px", padding: "1.5rem",
            color: "#D0CCBB", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.75,
            whiteSpace: "pre-wrap"
          }}>
            {result}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}

function DraftPage() {
  const [situation, setSituation] = useState("");
  const [docType, setDocType] = useState("demand letter");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const draft = async () => {
    if (!situation.trim() || loading) return;
    setLoading(true); setResult("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are JusticeAI, a legal drafting assistant. Create professional legal documents for people who cannot afford lawyers. Write clearly, formally, and assertively. Include [PLACEHOLDER] for names/dates the user needs to fill in.`,
          messages: [{ role: "user", content: `Draft a ${docType} for this situation:\n\n${situation}` }]
        })
      });
      const data = await res.json();
      setResult(data.content?.[0]?.text || "Could not draft. Try again.");
    } catch { setResult("Connection error."); }
    setLoading(false);
  };

  return (
    <PageWrapper title="Legal Response Generator" subtitle="Describe your situation and get a professional legal document">
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label style={{ color: "#888", fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", display: "block", marginBottom: "0.5rem" }}>Document Type</label>
          <select value={docType} onChange={e => setDocType(e.target.value)}
            style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,175,55,0.2)",
              borderRadius: "8px", padding: "0.7rem 1rem", color: "#F5F0E8",
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", outline: "none", width: "100%"
            }}>
            {["demand letter", "cease and desist", "complaint letter", "tenant notice response", "employment dispute letter", "contract termination notice"].map(t => (
              <option key={t} value={t} style={{ background: "#1a1a2e" }}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>
        </div>
        <textarea
          value={situation}
          onChange={e => setSituation(e.target.value)}
          placeholder="Describe your situation in detail. E.g., 'My landlord is refusing to return my security deposit of $1,500 after I moved out 45 days ago. I left the apartment in good condition...'"
          rows={6}
          style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "12px", padding: "1.2rem", color: "#F5F0E8",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.7,
            resize: "vertical", outline: "none", width: "100%", boxSizing: "border-box"
          }}
        />
        <button onClick={draft} disabled={loading || !situation.trim()}
          style={{
            background: "linear-gradient(135deg, #D4AF37, #B8941E)", color: "#0A0A12",
            border: "none", borderRadius: "8px", padding: "0.9rem",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "1rem",
            cursor: "pointer", opacity: loading || !situation.trim() ? 0.6 : 1
          }}>
          {loading ? "Drafting..." : "📝 Generate Document"}
        </button>
        {result && (
          <div style={{
            background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "12px", padding: "1.5rem",
            color: "#D0CCBB", fontFamily: "'DM Mono', monospace", fontSize: "0.85rem", lineHeight: 1.8,
            whiteSpace: "pre-wrap"
          }}>
            {result}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}

function RightsPage() {
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("");

  const lookup = async (topic) => {
    setSelected(topic); setLoading(true); setResult("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are JusticeAI. Explain legal rights clearly for ordinary people. Cover key rights, common violations, and what to do if rights are violated. Use simple language, bullet points, and be practical.",
          messages: [{ role: "user", content: `Explain my key rights under ${topic}. What should I know? What are common violations? What can I do if my rights are violated?${question ? `\n\nSpecific question: ${question}` : ""}` }]
        })
      });
      const data = await res.json();
      setResult(data.content?.[0]?.text || "Error fetching rights info.");
    } catch { setResult("Connection error."); }
    setLoading(false);
  };

  return (
    <PageWrapper title="Know Your Rights" subtitle="Select a legal area to understand your rights">
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.5rem" }}>
        {TOPICS.map(t => (
          <button key={t} onClick={() => lookup(t)}
            style={{
              background: selected === t ? "rgba(212,175,55,0.15)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${selected === t ? "rgba(212,175,55,0.5)" : "rgba(212,175,55,0.15)"}`,
              color: selected === t ? "#D4AF37" : "#999", borderRadius: "100px",
              padding: "0.5rem 1.2rem", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", transition: "all 0.2s"
            }}>
            {t}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
        <input value={question} onChange={e => setQuestion(e.target.value)}
          placeholder="Optional: ask a specific question..."
          style={{
            flex: 1, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "8px", padding: "0.7rem 1rem", color: "#F5F0E8",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", outline: "none"
          }} />
      </div>
      {loading && <div style={{ color: "#D4AF37", fontFamily: "'DM Sans', sans-serif", padding: "1rem" }}>Loading rights information...</div>}
      {result && (
        <div style={{
          background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)",
          borderRadius: "12px", padding: "1.5rem",
          color: "#D0CCBB", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.75,
          whiteSpace: "pre-wrap"
        }}>
          {result}
        </div>
      )}
    </PageWrapper>
  );
}

function PageWrapper({ title, subtitle, children }) {
  return (
    <div style={{
      minHeight: "100vh", background: "#0A0A12",
      padding: "8rem 2rem 4rem", display: "flex", flexDirection: "column", alignItems: "center"
    }}>
      <div style={{ width: "100%", maxWidth: "760px" }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", color: "#F5F0E8",
          marginBottom: "0.5rem", fontWeight: 700
        }}>{title}</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: "0.95rem", marginBottom: "2rem" }}>{subtitle}</p>
        {children}
        <div style={{
          marginTop: "2rem", padding: "1rem", borderRadius: "10px",
          background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.1)",
          fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#555", lineHeight: 1.6
        }}>
          ⚠️ <strong style={{ color: "#777" }}>Disclaimer:</strong> JusticeAI provides legal information, not legal advice. For serious matters, consult a licensed attorney. Information may vary by jurisdiction.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@400;500;600;700&family=DM+Mono&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ background: "#0A0A12", minHeight: "100vh" }}>
      <Navbar active={active} setActive={setActive} />
      {active === "home" && <Hero setActive={setActive} />}
      {active === "chat" && <ChatPage />}
      {active === "analyze" && <AnalyzePage />}
      {active === "draft" && <DraftPage />}
      {active === "rights" && <RightsPage />}
    </div>
  );
}