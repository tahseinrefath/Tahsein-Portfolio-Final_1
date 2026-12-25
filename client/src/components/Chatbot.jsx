import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUICK_PROMPTS = [
  "Who is Tahsein?",
  "Top Skills?",
  "Tell me about projects",
  "Celestra '26 Award?",
  "How to contact?"
];

function getLocalAnswer(input) {
  const q = input.toLowerCase();
  if (/hi|hello|hey|salam|namaste/.test(q)) {
    return "Hey there! 👋 I'm Tahsein AI. Ask me anything about Tahsein's skills, featured projects, internship, awards, or how to hire him!";
  }
  if (/skill|stack|tech|python|react|power\s?bi|sql|mongo|flask|excel|tableau/.test(q)) {
    return "Core Skills: Python, JavaScript, SQL, HTML, CSS, Flask, MySQL, Pandas, NumPy, Scikit-learn, Power BI, Tableau, MS Excel (Pivot Tables, Charts, VLOOKUP), Git & GitHub. Currently learning React.js, Node.js, MongoDB, and R Programming.";
  }
  if (/project|detective|lost|canteen|work|built|portfolio/.test(q)) {
    return "Featured Engineering: 1) AI Business Detective (6+ formats, MAD Z-Score + Isolation Forest, 48 pytest tests), 2) Digital Lost & Found (5-factor similarity engine, 13 languages incl. RTL Arabic), 3) Nehru Canteen System (1st Place at Celestra '26), and 4) R & ML Research.";
  }
  if (/award|celestra|win|prize|hackathon|research|paper|intern|npro|cert/.test(q)) {
    return "🏆 Tahsein won 1st Place at Celestra '26 Software Expo, completed an R Programming Data Science internship at Npro Technologies (Bangalore), co-authored 2 ML research papers, and holds certifications from IBM, IIT Bombay, and Infosys Springboard.";
  }
  if (/edu|college|degree|cgpa|grad|who|about|tahsein|school/.test(q)) {
    return "Tahsein Refath M is a 2026 B.Sc. Computer Science with Data Science graduate from Nehru Arts and Science College, Bharathiar University (CGPA 7.1/10), Class XII (51%, 2023) & Class X (2021) from Al Ameen Matriculation HSS. Based in Cholapuram, Thanjavur, and available to join immediately in Bengaluru.";
  }
  if (/contact|email|phone|whatsapp|hire|reach|cv|resume/.test(q)) {
    return "📧 Email: m.tahseinrifath@gmail.com | 📱 Phone/WhatsApp: +91 9789530496. You can also download his CV or send a direct message in the Contact section!";
  }
  return "Great question! I can tell you about Tahsein's skills (Python, Flask, React, Power BI, SQL, MongoDB), his 4 featured projects, his Celestra '26 1st Place award, or his contact details. What would you like to explore?";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Tahsein AI ✨ Ask me anything about Tahsein's skills, projects, awards, or availability."
    }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    let reply = getLocalAnswer(trimmed);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reply) reply = data.reply;
      }
    } catch {
      // Static fallback already computed
    }

    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    }, 450);
  };

  return (
    <div className="chatbot-dock">
      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot-window glass-card"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            role="dialog"
            aria-label="Tahsein AI Assistant"
          >
            <div className="cb-header">
              <div className="cb-title-wrap">
                <span className="cb-avatar">AI</span>
                <div>
                  <strong>Tahsein AI</strong>
                  <small><i /> Online &bull; Portfolio Guide</small>
                </div>
              </div>
              <button type="button" className="pm-close" aria-label="Close chat" onClick={() => setOpen(false)}>
                &times;
              </button>
            </div>

            <div className="cb-messages">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  className={`cb-msg ${m.role}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {m.text}
                </motion.div>
              ))}
              {typing && (
                <div className="cb-msg bot cb-typing">
                  <span /><span /><span />
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="cb-chips">
              {QUICK_PROMPTS.map((qp) => (
                <button key={qp} type="button" onClick={() => sendMessage(qp)}>
                  {qp}
                </button>
              ))}
            </div>

            <form
              className="cb-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
            >
              <input
                type="text"
                placeholder="Ask about skills, projects..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" aria-label="Send">&uarr;</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="chatbot-fab"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle AI Assistant"
      >
        <span className="fab-dot" />
        <span>{open ? "Close AI" : "Ask Tahsein AI"}</span>
      </motion.button>
    </div>
  );
}
