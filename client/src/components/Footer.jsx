import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.logo}>
          <span className={styles.accent}>&lt;</span>SI<span className={styles.accent}>/&gt;</span>
        </span>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Shabnam Islam. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
