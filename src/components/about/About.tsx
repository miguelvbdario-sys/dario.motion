"use client";

import Image from "next/image";
import { ABOUT as ABOUT_SRC } from "@/content/about";
import { useTr } from "@/lib/i18n";
import BoxReveal from "./BoxReveal";
import CircleText from "./CircleText";
import ContactButton from "./ContactButton";
import contactStyles from "./ContactButton.module.css";
import styles from "./About.module.css";

/*
 * ABOUT (#about): red sheet (site red + scanlines + guide columns, like the
 * BROADCAST cards). The portrait, with the intro text and buttons on the right.
 * Photo and text rise in when the scroll transition before it (AboutIntro) ends.
 */
export default function About() {
  const ABOUT = useTr(ABOUT_SRC);
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <h2 id="about-title" className={styles.srOnly}>
        About
      </h2>
      <div className={styles.guides} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* "MIGUEL DARIO" cut by the bottom edge, inside the section's bottom
          padding so it never reaches the text. */}
      <p className={`${styles.frame} ${styles.frameBot}`} data-frame aria-hidden="true">
        Miguel Dario
      </p>

      {/* Box reveal of the texts (label, lead, paragraph, buttons). */}
      <BoxReveal />

      <div className={styles.grid}>
        <p className={styles.label} data-box="0">{ABOUT.label}</p>

        <div className={styles.portrait}>
          {/* Round text badge on the photo's corner, turning with the scroll. */}
          <CircleText />
          <div className={styles.photo} data-enter style={{ "--i": 2 } as React.CSSProperties}>
            <Image
              src={ABOUT.photo.src}
              alt={ABOUT.photo.alt}
              width={ABOUT.photo.width}
              height={ABOUT.photo.height}
              sizes="(max-width: 767px) 50vw, 240px"
            />
          </div>
        </div>

        <div className={styles.text}>
          <p id="about-lead" className={styles.lead} data-box="1">
            {ABOUT.lead}
          </p>
          {/* Keyed by position: a key from the text remounted the paragraph on a
              language change, and the box reveal lost track of it. */}
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className={styles.body} data-box="2">
              {p}
            </p>
          ))}
          <div className={styles.buttons} data-box="3">
            {ABOUT.buttons.map((b) => {
              if (b.href === "#contact")
                return <ContactButton key={b.label} className={styles.button} dotClass={styles.buttonDot} label={b.label} />;
              // Contact Me = the main action (wide block, note, arrow); the course is a plain link.
              if (b.href === "/contact")
                return (
                  <a key={b.label} href={b.href} className={`${styles.button} ${styles.primary} ${contactStyles.trigger}`} data-magnetic>
                    <span className={styles.buttonDot} aria-hidden="true" />
                    <span className={styles.primaryText}>
                      <span className={styles.primaryLabel}>{b.label}</span>
                      {"note" in b && b.note ? <span className={styles.primaryNote}>{b.note}</span> : null}
                    </span>
                    <span className={styles.primaryArrow} aria-hidden="true">→</span>
                  </a>
                );
              const external = !b.href.startsWith("#");
              return (
                <a
                  key={b.label}
                  href={b.href}
                  className={styles.textLink}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <svg className={styles.textLinkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 9 12 5 2 9l10 4 10-4v6" />
                    <path d="M6 10.6V16a6 3 0 0 0 12 0v-5.4" />
                  </svg>
                  {b.label} <span aria-hidden="true">→</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
