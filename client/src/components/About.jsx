import { useStaggerReveal } from "../hooks/useReveal";
import useReveal from "../hooks/useReveal";
import styles from "../styles/About.module.css";

export default function About() {
  const headerRef = useReveal();
  const getRef    = useStaggerReveal(5, 90, 0.1);

  return (
    <section id="about">
      <div className="container">
        <div ref={headerRef} className="reveal">
          <p className="section-label">Who I Am</p>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className={styles.bento}>

          {/* ── Bio card ── */}
          <div ref={getRef(0)} className={`reveal-scale ${styles.card} ${styles.cardBio}`}>
            <div className={styles.bioHeader}>
              <div className={styles.avatar}><span>SI</span></div>
              <div>
                <p className={styles.bioName}>Shabnam Islam</p>
                <span className={styles.bioBadge}>Backend Developer</span>
              </div>
            </div>
            <p className={styles.bioText}>
              Results-driven Backend Developer with <strong>2+ years of experience</strong> in
              designing, developing, and maintaining scalable applications. Proficient in{" "}
              <strong>Java, Spring Boot, and AWS</strong>. Committed to delivering high-quality
              software solutions and seeking to leverage cloud and backend expertise to
              contribute to innovative projects.
            </p>
            <div className={styles.bioTags}>
              {["Problem Solver", "Cloud Enthusiast", "Clean Code Advocate"].map((t) => (
                <span key={t} className={styles.bioTag}>{t}</span>
              ))}
            </div>
          </div>

          {/* ── Stat: Years ── */}
          <a
            ref={getRef(1)}
            href="#experience"
            className={`reveal-scale ${styles.card} ${styles.cardStat} ${styles.cardStatLink}`}
          >
            <span className={styles.statNum}>2<span className={styles.statPlus}>+</span></span>
            <span className={styles.statLabel}>Years of Experience</span>
            <div className={styles.statGlow} aria-hidden="true" />
          </a>

          {/* ── Stat: Tech ── */}
          <a
            ref={getRef(2)}
            href="#skills"
            className={`reveal-scale ${styles.card} ${styles.cardStat} ${styles.cardStatLink}`}
          >
            <span className={styles.statNum}>10<span className={styles.statPlus}>+</span></span>
            <span className={styles.statLabel}>Technologies Mastered</span>
            <div className={styles.statGlow} aria-hidden="true" />
          </a>

          {/* ── Stat: Certs ── */}
          <a
            ref={getRef(3)}
            href="#certifications"
            className={`reveal-scale ${styles.card} ${styles.cardStat} ${styles.cardStatLink}`}
          >
            <span className={styles.statNum}>2</span>
            <span className={styles.statLabel}>Cloud Certifications</span>
            <div className={styles.statGlow} aria-hidden="true" />
          </a>

          {/* ── Download CV card ── */}
          <div ref={getRef(4)} className={`reveal-scale ${styles.card} ${styles.cardCV}`}>
            <div className={styles.cvIcon} aria-hidden="true"><FileIcon /></div>
            <p className={styles.cvTitle}>My Resume</p>
            <p className={styles.cvSub}>Full work history, skills &amp; certifications</p>
            <a href="/Shabnam_Resume.pdf" download className={styles.cvBtn}>
              <DownloadIcon /> Download CV
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

function FileIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}
