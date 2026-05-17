import useReveal from "../hooks/useReveal";
import styles from "../styles/Skills.module.css";

const skillGroups = [
  {
    label: "Languages",
    skills: ["Java", "HTML5 / CSS3", "JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "Backend & Cloud",
    skills: ["Node.js", "Spring Framework", "Spring Boot", "Apache Tomcat", "AWS Lambda", "AWS S3", "AWS RDS", "AWS EC2"],
  },
  {
    label: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    label: "Tools & DevOps",
    skills: ["Git", "GitHub", "Jenkins", "Docker", "Postman"],
  },
  {
    label: "Certifications",
    skills: [
      { name: "AWS Certified Cloud Practitioner", href: "https://www.credly.com/badges/edb08d30-295d-4495-8440-89176e108b7e/public_url" },
      { name: "Microsoft Certified: Azure Fundamentals", href: "https://learn.microsoft.com/en-us/users/islamshabnam-4771/credentials/3108419e246a1aea" },
    ],
    highlight: true,
  },
];

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <div ref={ref} className="reveal">
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <div className={styles.groups}>
            {skillGroups.map((group) => (
              <div
                key={group.label}
                id={group.label === "Certifications" ? "certifications" : undefined}
                className={styles.group}
              >
                <h3 className={styles.groupLabel}>{group.label}</h3>
                <div className={styles.tags}>
                  {group.skills.map((skill) => {
                    const name = typeof skill === "string" ? skill : skill.name;
                    const href = typeof skill === "object" ? skill.href : null;
                    const cls = `${styles.tag} ${group.highlight ? styles.tagHighlight : ""}`;
                    return href ? (
                      <a key={name} href={href} target="_blank" rel="noreferrer" className={cls}>
                        {name} ↗
                      </a>
                    ) : (
                      <span key={name} className={cls}>{name}</span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
