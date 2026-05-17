import { useState, useEffect } from "react";
import styles from "../styles/Navbar.module.css";

const links = ["Home", "About", "Skills", "Experience", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>

        {/* Logo */}
        <a href="#home" className={styles.logo} onClick={(e) => handleNav(e, "home")}>
          <span className={styles.logoMark}>SI</span>
          <span className={styles.logoDot}></span>
        </a>

        {/* Nav links */}
        <ul className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={(e) => handleNav(e, link)}>
                {link}
              </a>
            </li>
          ))}
          {/* Mobile-only resume button */}
          <li className={styles.mobileResume}>
            <a href="/Shabnam_Resume.pdf" download className={styles.resumeBtn}>
              <DownloadIcon /> Download Resume
            </a>
          </li>
        </ul>

        {/* Desktop resume button */}
        <a href="/Shabnam_Resume.pdf" download className={`${styles.resumeBtn} ${styles.desktopResume}`}>
          <DownloadIcon /> Download Resume
        </a>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}
