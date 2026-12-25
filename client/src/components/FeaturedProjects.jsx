import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FALLBACK_PROJECTS } from "../data/fallbackData";
import { WordReveal } from "./MotionText";

function ProjectPreview({ slug }) {
  if (slug === "ai-business-detective") {
    return (
      <>
        <div className="pv-bar"><i /><i /><i /><em>ai-business-detective.py</em></div>
        <div className="pv-body">
          <div className="pv-kpis">
            <div><small>HEALTH SCORE</small><strong>84/100</strong></div>
            <div><small>ANOMALIES</small><strong style={{ color: "#fbbf24" }}>3 Flagged</strong></div>
            <div><small>PYTEST</small><strong style={{ color: "#34d399" }}>48 Passed</strong></div>
          </div>
          <div className="pv-bars">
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
        <div className="pv-bar"><i /><i /><i /><em>lost-and-found-matcher</em></div>
        <div className="pv-body">
          <div className="pv-kpis">
            <div><small>MATCH TIER</small><strong style={{ color: "#34d399" }}>88% HIGH</strong></div>
            <div><small>LANGUAGES</small><strong>13 + RTL</strong></div>
            <div><small>WEIGHTS</small><strong>5 Factors</strong></div>
          </div>
          <div className="pv-bars">
            <i style={{ height: "88%" }} className="hot" /><i style={{ height: "64%" }} />
            <i style={{ height: "56%" }} /><i style={{ height: "44%" }} /><i style={{ height: "38%" }} />
          </div>
        </div>
      </>
    );
  }
  if (slug === "nehru-canteen-system") {
    return (
      <>
        <div className="pv-bar"><i /><i /><i /><em>nehru-canteen-system</em></div>
        <div className="pv-body">
          <div className="pv-kpis">
            <div><small>TOKEN</small><strong style={{ color: "#34d399" }}>#TKN-042</strong></div>
            <div><small>AWARD</small><strong style={{ color: "#fbbf24" }}>1st Place</strong></div>
            <div><small>EXPO</small><strong>Celestra &rsquo;26</strong></div>
          </div>
          <div className="pv-bars">
            <i style={{ height: "58%" }} /><i style={{ height: "76%" }} />
            <i style={{ height: "94%" }} className="hot" /><i style={{ height: "82%" }} />
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="pv-bar"><i /><i /><i /><em>npro-r-analytics.R</em></div>
      <div className="pv-body">
        <div className="pv-kpis">
          <div><small>INTERNSHIP</small><strong style={{ color: "#34d399" }}>Npro Tech</strong></div>
          <div><small>PAPERS</small><strong style={{ color: "#fbbf24" }}>2 ML Papers</strong></div>
          <div><small>STACK</small><strong>dplyr / ggplot2</strong></div>
        </div>
        <div className="pv-bars">
          <i style={{ height: "48%" }} /><i style={{ height: "72%" }} />
          <i style={{ height: "86%" }} className="hot" /><i style={{ height: "68%" }} />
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
                    <WordReveal text={proj.titleMain} stagger={0.05} />{" "}
                    <em>{proj.titleItalic}</em>
                  </h3>
                  <p className="proj-lead">{proj.lead}</p>
                  <p className="proj-desc">{proj.description}</p>
                  <div className="proj-btns">
                    <button type="button" className="btn-emerald" onClick={() => setActiveModal(proj)}>
                      {proj.slug === "r-programming-ml-research" ? "View Credentials →" : "Case Study →"}
                    </button>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        GitHub &nearr;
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
