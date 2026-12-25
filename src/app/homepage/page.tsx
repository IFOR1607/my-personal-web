"use client";

import { useEffect, useState } from "react";
import styles from "./homepage.module.css";

const projects = [

  {
    category: "WEB APPLICATION",
    date: "2026",
    title: "Family Hub",
    description: "A centralized digital space built for family coordination and shared utilities.",
    url: "https://family-hub-six-fawn.vercel.app/",
    tech: ["React", "Next.js", "Supabase"],
  },
  {
    category: "WEB APPLICATION",
    date: "2026",
    title: "Family Hub",
    description: "A centralized digital space built for family coordination and shared utilities.",
    url: "https://my-personal-web-umber-phi.vercel.app/ecosmartbin",
    tech: ["React", "Next.js", "Supabase"],
  },
  {
    category: "WEB APPLICATION",
    date: "2026",
    title: "VoltStore",
    description: "A centralized digital space built for family coordination and shared utilities.",
    url: "https://inventories-nine.vercel.app/",
    tech: ["React", "Next.js", "Supabase","midtrans"],
  }

];

export default function Home() {
  const [time, setTime] = useState("--:--");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );

      setDate(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          day: "2-digit",
          month: "long",
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className={styles.page}>
      {/* BACKGROUND */}
      <div className={styles.backgroundOverlay} />

      {/* DECORATIVE ALYA */}
      <div className={styles.alyaDecoration}>
        <img src="/images/alya.png" alt="Alya decoration" />
      </div>

      {/* LEFT SIDEBAR */}
      <aside className={`${styles.sidebar} ${styles.glass}`}>
        <a href="/" className={`${styles.sideIcon} ${styles.active}`} title="Home">⌂</a>
        <a href="#projects" className={styles.sideIcon} title="Projects">▤</a>
        <a href="/about" className={styles.sideIcon} title="About">♙</a>
        <a href="#social" className={styles.sideIcon} title="Social">◎</a>
        <div className={styles.sidebarDivider} />
        <button className={`${styles.sideIcon} ${styles.themeButton}`} title="Theme">◐</button>
      </aside>

      {/* MAIN CONTENT */}
      <div className={styles.mainWrapper}>
        {/* TOP BAR */}
        <header className={`${styles.topbar} ${styles.glass}`}>
          <a href="/" className={styles.brand}>
            Red<span>Corp</span><i>.</i>
          </a>

          <div className={styles.topbarRight}>
            <span className={styles.systemStatus}>
              <span className={styles.onlineDot} />
              SYSTEM ONLINE
            </span>
            <div className={styles.topAvatar}>R</div>
          </div>
        </header>

        {/* HERO */}
        <section className={`${styles.heroPanel} ${styles.glass}`}>
          <div className={styles.heroLeft}>
            <div className={styles.clockWidget}>
              <span className={styles.clockTime}>{time}</span>
              <span className={styles.clockDate}>{date}</span>
            </div>

            <div className={styles.welcomeText}>
              <span className={styles.eyebrow}>
                WELCOME TO MY PORTFOLIO
              </span>

              <h1>
                WEBNYA MASIH, <span>TAHAP PENGEMBANGAN.</span>
              </h1>

              <p>
                masih dummy semua, nunggu uas selesai dulu.
              </p>

              <div className={styles.heroButtons}>
                <a href="#projects" className={styles.primaryButton}>
                  Explore Projects <span>↗</span>
                </a>
                <a href="/about" className={styles.secondaryButton}>
                  About Me
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT WIDGETS */}
          <div className={styles.heroRight}>
            <div className={`${styles.profileWidget} ${styles["glass-light"]}`}>
              <div className={styles.profileHeading}>
                <div className={styles.profileImage}>
                  <img
                    src="/images/profile.jpeg"
                    alt="My profile"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <span className={styles.profileFallback}>R</span>
                </div>

                <div>
                  <span className={styles.widgetLabel}>PERSONAL PROFILE</span>
                  <h2>Muhammad Rofi Nurzihad</h2>
                  <p>Student · Indonesia</p>
                </div>
              </div>

              <p className={styles.profileBio}>
                As a DevOps Junior i think, maybe someday i become an IT Infrastructure.
              </p>

              <a href="/about" className={styles.widgetLink}>
                View my profile ↗
              </a>
            </div>

            <div className={styles.miniWidgets}>
              <div className={`${styles.miniWidget} ${styles["glass-light"]}`}>
                <span className={styles.miniIcon}>✧</span>
                <span className={styles.widgetLabel}>INTERESTS</span>
                <h3>Technology</h3>
                <p>Learning & creating</p>
              </div>

              <div className={`${styles.miniWidget} ${styles["glass-light"]}`}>
                <span className={styles.miniIcon}>⌘</span>
                <span className={styles.widgetLabel}>CURRENTLY</span>
                <h3>Building</h3>
                <p>RedCorp Portfolio</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SHOWCASE */}
        <section className={`${styles.articlesPanel} ${styles.glass}`} id="projects">
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>SELECTED WORKS</span>
              <h2>Featured <span>Projects.</span></h2>
            </div>

            <a href="#projects" className={styles.viewAll}>
              Showcase ↗
            </a>
          </div>

          <div className={`${styles.articleGrid} ${styles.projectGrid}`}>
            {projects.map((project, index) => (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.articleCard} ${styles["glass-light"]} ${styles.projectCard}`}
                key={project.url}
              >
                {/* FULL-BLEED LIVE PREVIEW */}
                <div className={styles.previewWrapper}>
                  <div className={styles.screenshotFallback}>
                    <span>0{index + 1}</span>
                    <div className={styles.visualSymbol}>✳</div>
                  </div>

                  <iframe
                    src={project.url}
                    title={`${project.title} live preview`}
                    className={styles.liveIframe}
                    loading="lazy"
                    tabIndex={-1}
                  />
                </div>

                {/* PROJECT DETAILS */}
                <div className={styles.articleInfo}>
                  <div className={styles.articleMeta}>
                    <span>{project.category}</span>
                    <span>{project.date}</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className={styles.techStack}>
                    {project.tech.map((item) => (
                      <span key={item} className={styles.techBadge}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <span className={styles.readMore}>
                    Visit live site ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
          <h1>Other projects to follow..</h1>
        </section>

        {/* FOOTER */}
        <footer className={`${styles.footer} ${styles.glass}`} id="social">
          <div>
            <a href="/" className={styles.brand}>
              Red<span>Corp</span><i>.</i>
            </a>
            <p>A personal portfolio built with curiosity.</p>
          </div>

          <span>© 2026 RedCorp. All rights reserved.</span>
        </footer>
      </div>

      {/* BOTTOM DOCK */}
      <nav className={`${styles.bottomDock} ${styles.glass}`}>
        <a href="/" title="Home">⌂</a>
        <a href="#projects" title="Projects">▤</a>
        <a href="/about" title="About">♙</a>
        <a href="#social" title="Social">◎</a>
      </nav>
    </main>
  );
}