import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FALLBACK_PROJECTS } from "../data/fallbackData";
import { WordReveal } from "./MotionText";

function ProjectScreen({ slug }) {
  if (slug === "ai-business-detective") {
    return (
      <>
        <div className="ms-bar"><span /><span /><span /><em>ai-business-detective.py</em></div>
        <div className="ms-content">
          <div className="ms-kpi-row">
            <div><small>HEALTH SCORE</small><strong>84/100</strong></div>
            <div><small>ANOMALIES</small><strong className="hot-txt">3 Flagged</strong></div>
            <div><small>PYTEST</small><strong>48 Passed</strong></div>
          </div>
          <div className="ms-chart-bars">
            <i style={{ height: "42%" }} /><i style={{ height: "68%" }} /><i style={{ height: "52%" }} />
            <i style={{ height: "92%" }} className="hot" /><i style={{ height: "64%" }} />
            <i style={{ height: "84%" }} /><i style={{ height: "48%" }} /><i style={{ height: "76%" }} />
          </div>
        </div>
      </>
    );
  }
  if (slug === "digital-lost-and-found") {
    return (
      <>
        <div className="ms-bar"><span /><span /><span /><em>lost-and-found-matcher</em></div>
        <div className="ms-content">
          <div className="ms-match">
            <div className="ms-match-top"><span>SMART MATCH #09</span><em className="badge-hi">88% HIGH</em></div>
            <p>Item Name (40%) &bull; Category (20%) &bull; Location (20%)</p>
            <div className="ms-bars-mini"><div><span /></div><div><span /></div></div>
            <div className="ms-langs">13 Languages &bull; RTL Arabic Supported</div>
          </div>
        </div>
      </>
    );
  }
  if (slug === "nehru-canteen-system") {
    return (
      <>
        <div className="ms-bar"><span /><span /><span /><em>nehru-canteen-system</em></div>
        <div className="ms-content">
          <div className="ms-match">
            <div className="ms-match-top"><span>TOKEN #TKN-042</span><em className="badge-hi">READY</em></div>
            <p>Online Ordering &bull; Digital Tokens &bull; Live Queue</p>
            <div className="ms-kpi-row" style={{ marginTop: 12, marginBottom: 0 }}>
              <div><small>QUEUE</small><strong>04 Active</strong></div>
              <div><small>AWARD</small><strong className="hot-txt">1st Place</strong></div>
              <div><small>EXPO</small><strong>Celestra &rsquo;26</strong></div>
            </div>
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="ms-bar"><span /><span /><span /><em>npro-r-analytics.R</em></div>
      <div className="ms-content">
        <div className="ms-match">
          <div className="ms-match-top"><span>NPRO TECHNOLOGIES</span><em className="badge-hi">BANGALORE</em></div>
          <p>dplyr &bull; tidyr &bull; ggplot2 &bull; Statistical Modeling</p>
          <div className="ms-langs">2 ML Research Papers &bull; 5+ Certifications</div>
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
          className="section-head-left"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="micro-label red-dot-label"><i /> PRODUCTION SYSTEMS</span>
          <h2 className="display-lg metallic-text">
            FEATURED<br />ENGINEERING
          </h2>
        </motion.div>

        <div className="featured-stack">
          {projects.map((proj, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <article key={proj.slug} className={`feat-row ${isFlipped ? "flip" : ""}`}>
                <motion.div
                  className="feat-media island-card"
                  initial={{ opacity: 0, y: 72, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveModal(proj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveModal(proj)}
                >
                  <div className="studio-desk">
                    <div className="macbook-wrap">
                      <div className="macbook-lid">
                        <div className="macbook-notch" />
                        <div className="macbook-screen">
                          <ProjectScreen slug={proj.slug} />
                        </div>
                      </div>
                      <div className="macbook-base"><span /></div>
                    </div>
                  </div>
                  <span className="view-details-pill">VIEW DETAILS &nearr;</span>
                </motion.div>

                <motion.div
                  className="feat-info"
                  initial={{ opacity: 0, y: 56 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="feat-meta">{proj.meta}</span>
                  <h3>
                    <WordReveal text={proj.titleMain} stagger={0.05} />{" "}
                    <em className="serif-italic">{proj.titleItalic}</em>
                  </h3>
                  <p className="feat-lead">
                    <WordReveal text={proj.lead} delayBase={0.08} stagger={0.025} />
                  </p>
                  <p className="feat-desc">
                    <WordReveal text={proj.description} delayBase={0.14} stagger={0.012} />
                  </p>
                  <div className="feat-links">
                    <button type="button" className="pill-btn" onClick={() => setActiveModal(proj)}>
                      {proj.slug === "r-programming-ml-research" ? "View Credentials →" : "Case Study →"}
                    </button>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="pill-link">
                        GitHub &nearr;
                      </a>
                    )}
                  </div>
                </motion.div>
              </article>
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
              className="proj-modal-card island-card"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="pm-top">
                <div>
                  <p className="pm-kicker">{activeModal.caseStudyKicker}</p>
                  <h3>{activeModal.caseStudyTitle}</h3>
                </div>
                <button type="button" className="pm-close" aria-label="Close" onClick={() => setActiveModal(null)}>
                  &times;
                </button>
              </div>
              <div className="pm-body">
                <div className="pm-block">
                  <h4>Architecture &amp; Highlights</h4>
                  <ul>
                    {activeModal.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
