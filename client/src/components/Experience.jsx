import useReveal, { useStaggerReveal, useTimelineDraw } from "../hooks/useReveal";
import styles from "../styles/Experience.module.css";

const experience = [
  {
    company: "Capgemini",
    role: "Senior Analyst",
    period: "12/2023 – Present",
    location: "Bangalore, India",
    current: true,
    points: [
      "Engineered core backend services using Java and Spring Boot, cutting processing delays by 40%",
      "Sped up REST API development by up to 90% using Cursor AI for rapid, high-quality feature releases",
      "Deployed scalable cloud infrastructure via Docker and Amazon EKS/ECR, ensuring 99.9% uptime",
      "Optimized Oracle and MySQL databases, accelerating complex query execution and data retrieval by 60%",
    ],
  },
];

export default function Experience() {
  const headerRef  = useReveal();
  const trackRef   = useTimelineDraw();
  const getRef     = useStaggerReveal(experience.length, 120, 0.1);

  return (
    <section id="experience" className={styles.section}>
      <div className="container">

        <div ref={headerRef} className="reveal">
          <p className="section-label">Career</p>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className={styles.timeline}>
          {/* Animated track */}
          <div ref={trackRef} className={styles.track} aria-hidden="true" />

          {experience.map((job, i) => (
            <div key={i} className={`${styles.item} ${job.current ? styles.itemCurrent : ""}`}>
              <div className={`${styles.dot} ${job.current ? styles.dotCurrent : ""}`} aria-hidden="true">
                {job.current && <div className={styles.dotRing} />}
              </div>

              <div ref={getRef(i)} className={`reveal-left ${styles.card}`}>
                <div className={styles.header}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <span className={styles.company}>{job.company}</span>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.period}>{job.period}</span>
                    <span className={styles.location}>
                      <PinIcon /> {job.location}
                    </span>
                  </div>
                </div>

                <ul className={styles.points}>
                  {job.points.map((pt, j) => {
                    const [label, ...rest] = pt.split(": ");
                    return (
                      <li key={j}>
                        <span className={styles.bullet} aria-hidden="true" />
                        <span>
                          <strong className={styles.ptLabel}>{label}:</strong>{" "}
                          {rest.join(": ")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline", marginRight: 3 }}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
