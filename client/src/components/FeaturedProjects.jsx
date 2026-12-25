import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FALLBACK_PROJECTS } from "../data/fallbackData";

function ProjectPreview({ slug }) {
  if (slug === "ai-business-detective") {
    return (
      <>
        <div className="pv-bar"><i /><i /><i /><em>ai-business-detective.py</em></div>
        <div className="pv-body pv-detective">
          <div className="pv-formats">
            <span>CSV</span><span>XLSX</span><span>PDF</span><span>PBIX</span><span>JSON</span>
          </div>
          <div className="pv-det-main">
            <div className="pv-gauge">
              <svg viewBox="0 0 100 100" className="pv-ring-svg">
                <circle cx="50" cy="50" r="40" className="ring-bg" />
                <circle cx="50" cy="50" r="40" className="ring-val" strokeDasharray="211 251" />
              </svg>
              <div className="pv-gauge-txt">
                <strong>84</strong>
                <small>HEALTH</small>
              </div>
            </div>
            <div className="pv-spark">
              <svg viewBox="0 0 220 90" className="pv-line-svg">
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3"
                  points="8,68 42,56 76,62 110,22 144,48 178,30 212,18"
                />
                <circle cx="110" cy="22" r="6" fill="#fbbf24" />
                <circle cx="110" cy="22" r="11" fill="rgba(251,191,36,0.25)" />
              </svg>
              <div className="pv-anomaly-tag">⚠ Anomaly Spike • MAD Z-Score + Isolation Forest</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (slug === "digital-lost-and-found") {
    return (
      <>
        <div className="pv-bar"><i /><i /><i /><em>lost-and-found-matcher</em></div>
        <div className="pv-body pv-lostfound">
          <div className="pv-match-row">
            <div className="pv-item-box">
              <small>LOST REPORT</small>
              <strong>Dell Backpack</strong>
              <span>Block B &bull; 14:20</span>
            </div>
            <div className="pv-match-score">
              <strong>88%</strong>
              <span>HIGH MATCH</span>
            </div>
            <div className="pv-item-box found">
              <small>FOUND ITEM</small>
              <strong>Black Laptop Bag</strong>
              <span>Main Lab &bull; 15:05</span>
            </div>
          </div>
          <div className="pv-weights">
            <div><span>Name 40%</span><i style={{ width: "90%" }} /></div>
            <div><span>Category 20%</span><i style={{ width: "85%" }} /></div>
            <div><span>Location 20%</span><i style={{ width: "78%" }} /></div>
          </div>
          <div className="pv-langs">EN &bull; தமிழ் &bull; العربية (RTL) &bull; हिन्दी &bull; 13 Languages</div>
        </div>
      </>
    );
  }

  if (slug === "nehru-canteen-system") {
    return (
      <>
        <div className="pv-bar"><i /><i /><i /><em>nehru-canteen-system</em></div>
        <div className="pv-body pv-canteen">
          <div className="pv-ticket">
            <div className="pv-ticket-top">
              <div>
                <small>DIGITAL TOKEN</small>
                <strong>#TKN-042</strong>
              </div>
              <span className="pv-ready-pill">READY FOR PICKUP</span>
            </div>
            <div className="pv-order-lines">
              <div><span>Masala Dosa &times; 2</span><em>&#8377;80</em></div>
              <div><span>Filter Coffee &times; 1</span><em>&#8377;20</em></div>
            </div>
            <div className="pv-steps-track">
              <span className="done">Ordered</span>
              <span className="done">Preparing</span>
              <span className="active">Ready</span>
            </div>
          </div>
          <div className="pv-expo-seal">&#127942; 1st Prize &bull; Celestra &rsquo;26 Expo</div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="pv-bar"><i /><i /><i /><em>npro-r-analytics.R</em></div>
      <div className="pv-body pv-research">
        <div className="pv-scatter-box">
          <svg viewBox="0 0 240 100" className="pv-scatter-svg">
            <line x1="16" y1="84" x2="226" y2="18" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="32" cy="76" r="4" fill="#34d399" />
            <circle cx="58" cy="64" r="5" fill="#34d399" />
            <circle cx="86" cy="68" r="4" fill="#10b981" />
            <circle cx="114" cy="48" r="5.5" fill="#fbbf24" />
            <circle cx="142" cy="44" r="4" fill="#34d399" />
            <circle cx="176" cy="34" r="5" fill="#34d399" />
            <circle cx="206" cy="24" r="4.5" fill="#fbbf24" />
          </svg>
          <span className="pv-r-code">ggplot(df, aes(x, y)) + geom_smooth()</span>
        </div>
        <div className="pv-research-badges">
          <span>NPRO Tech Intern</span>
          <span>2 ML Research Papers</span>
          <span>dplyr &bull; tidyr</span>
        </div>
      </div>
    </>
  );
}

export default function FeaturedProjects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects?.length) setProjects(data.projects);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="kicker"><i /> SELECTED WORK</span>
          <h2 className="sec-title">
            Featured <span className="grad-text">Engineering</span>
          </h2>
        </motion.div>

        <div className="proj-stack">
          {projects.map((proj, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <motion.article
                key={proj.slug}
                className={`glass-card proj-card ${isFlipped ? "flip" : ""}`}
                initial={{ opacity: 0, y: 68, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="proj-visual" onClick={() => setActiveModal(proj)} role="button" tabIndex={0}>
                  <ProjectPreview slug={proj.slug} />
                </div>

                <div className="proj-copy">
                  <span className="proj-meta">{proj.meta}</span>
                  <h3>
                    {proj.titleMain} <em>{proj.titleItalic}</em>
                  </h3>
                  <p className="proj-lead">{proj.lead}</p>
                  <p className="proj-desc">{proj.description}</p>
                  <div className="proj-btns">
                    <button type="button" className="btn-emerald" onClick={() => setActiveModal(proj)}>
                      {proj.slug === "r-programming-ml-research" ? "View Credentials →" : "Case Study →"}
                    </button>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        GitHub &#8599;
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="proj-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setActiveModal(null)}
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
                  <p className="pm-kicker">{activeModal.caseStudyKicker}</p>
                  <h3>{activeModal.caseStudyTitle}</h3>
                </div>
                <button type="button" className="pm-close" onClick={() => setActiveModal(null)}>&times;</button>
              </div>
              <div className="pm-block">
                <ul>
                  {activeModal.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
