import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [toast, setToast] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("m.tahseinrifath@gmail.com");
    } catch {}
    showToast("Copied: m.tahseinrifath@gmail.com");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        showToast("Message saved to MongoDB!");
        setForm({ name: "", email: "", message: "" });
        setFormOpen(false);
      } else {
        window.location.href = `mailto:m.tahseinrifath@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}`;
      }
    } catch {
      window.location.href = `mailto:m.tahseinrifath@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}`;
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            className="contact-left"
            initial={{ opacity: 0, y: 58 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="kicker"><i /> AVAILABLE FOR ROLES &amp; COLLABORATION</span>
            <h2 className="contact-mega">
              LET&rsquo;S BUILD<br />
              <span className="grad-text">INTELLIGENT</span><br />
              SYSTEMS.
            </h2>
            <p className="hero-lead">
              Immediate joiner for Python Developer, Full-Stack MERN, and Data Analyst roles.
              Send a message, copy my email, or download my CV.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-emerald" onClick={() => setFormOpen(true)}>
                Send a message &#8599;
              </button>
              <a
                href="https://wa.me/919789530496"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp &#8599;
              </a>
              <button type="button" className="btn-ghost" onClick={handleCopy}>
                Copy email
              </button>
              <a
                href="./TAHSEIN_REFATH_M_RESUME.pdf"
                download="TAHSEIN_REFATH_M_RESUME.pdf"
                className="btn-ghost"
              >
                Download Resume &darr;
              </a>
            </div>
          </motion.div>

          <motion.div
            className="glass-card contact-island"
            initial={{ opacity: 0, y: 70, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="mailto:m.tahseinrifath@gmail.com" className="ci-row ci-row-link">
              <div>
                <span>EMAIL</span>
                <strong>m.tahseinrifath@gmail.com</strong>
              </div>
              <em className="ci-ext">&#8599;</em>
            </a>
            <a
              href="https://wa.me/919789530496"
              target="_blank"
              rel="noopener noreferrer"
              className="ci-row ci-row-link"
            >
              <div>
                <span>WHATSAPP</span>
                <strong>+91 97895 30496</strong>
              </div>
              <em className="ci-ext">&#8599;</em>
            </a>
            <div className="ci-row">
              <span>BASED IN</span>
              <strong>Cholapuram, Thanjavur (Open to Bengaluru)</strong>
            </div>
            <div className="ci-row">
              <span>FOCUS</span>
              <strong>Python &bull; Flask &bull; MySQL &bull; Power BI &bull; Data Analytics</strong>
            </div>
            <div className="ci-elsewhere">
              <span>ELSEWHERE</span>
              <div className="ci-socials">
                <a href="https://github.com/tahseinrefath?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
                <a href="https://linkedin.com/in/tahsein-refath-m" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
                <a href="https://wa.me/919789530496" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WA</a>
                <a href="mailto:m.tahseinrifath@gmail.com" aria-label="Email">&#9993;</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {formOpen && (
          <motion.div
            className="proj-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setFormOpen(false)}
          >
            <motion.div
              className="proj-modal-card glass-card"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="pm-top">
                <div>
                  <p className="pm-kicker">DIRECT MESSAGE (MONGODB)</p>
                  <h3>Get in Touch</h3>
                </div>
                <button type="button" className="pm-close" onClick={() => setFormOpen(false)}>&times;</button>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" className="btn-emerald" disabled={sending}>
                  {sending ? "Sending..." : "Send Message →"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
