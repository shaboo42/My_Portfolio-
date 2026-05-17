import styles from "../styles/Hero.module.css";

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className={styles.hero}>
      {/* Ambient background orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      {/* Ember particles */}
      <div className={styles.embers} aria-hidden="true">
        <span className={styles.ember} />
        <span className={styles.ember} />
        <span className={styles.ember} />
        <span className={styles.ember} />
        <span className={styles.ember} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* ── Text ── */}
        <div className={styles.text}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Available for new projects
          </div>

          <p className={styles.greeting}>Hey there, I'm</p>

          <h1 className={styles.name}>Shabnam Islam</h1>

          <h2 className={styles.role}>
            Results-driven{" "}
            <span className={styles.roleAccent}>Backend Developer</span>
          </h2>

          <p className={styles.tagline}>
            Building scalable, cloud-native backend systems with{" "}
            <strong>Java</strong>, <strong>Spring Boot</strong> &amp; <strong>AWS</strong>.
          </p>

          <div className={styles.cta}>
            <button className={styles.btnPrimary} onClick={() => scrollTo("contact")}>
              Hire Me
              <ArrowIcon />
            </button>
            <button className={styles.btnSecondary} onClick={() => scrollTo("experience")}>
              View Projects
              <span className={styles.arrowHover}>→</span>
            </button>
          </div>

          <div className={styles.techRow}>
            {["Java", "Spring Boot", "AWS", "Docker", "Node.js"].map((t) => (
              <span key={t} className={styles.techPill}>{t}</span>
            ))}
          </div>
        </div>

        {/* ── Avatar ── */}
        <div className={styles.imageWrap}>
          <div className={styles.glowRing} aria-hidden="true" />
          <div className={styles.avatarFrame}>
            <img src="/photo.png" alt="Shabnam Islam" className={styles.avatar} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.mouse}><div className={styles.wheel} /></div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  );
}
