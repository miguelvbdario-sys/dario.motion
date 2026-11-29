"use client";

import { useEffect, useState } from "react";
import { WHATSAPP, WhatsAppIcon } from "@/components/about/ContactButton";
import { useLang } from "@/lib/i18n";
import styles from "./WhatsAppFab.module.css";

/*
 * Fixed pill (bottom right, black): shown from the top until About me.
 *   - with href (main page): "Let's Make a Project!", text only, opens /contact.
 *   - without (course page): WhatsApp icon + "Talk to me", opens the chat
 *     (number in ContactButton.tsx, WHATSAPP).
 */
/** accent: hover colour (main page red, course purple). */
export default function WhatsAppFab({
  accent = "#e60000",
  label,
  href,
  text,
}: {
  accent?: string;
  label?: { en: string; pt: string };
  href?: string;
  /** WhatsApp only: message already typed in the chat (so Miguel knows where it came from). */
  text?: string;
}) {
  // Used on both pages (main EN, course PT), so the text is picked by language here.
  const pt = useLang().lang === "pt";
  const [shown, setShown] = useState(false);
  useEffect(() => {
    // Shown from the top, hidden once "About me" comes on screen.
    const about = document.getElementById("about-start");
    const check = () =>
      setShown((!about || about.getBoundingClientRect().top > window.innerHeight * 0.85));
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <a
      className={styles.fab}
      data-shown={shown || undefined}
      style={{ "--fab-hover": accent } as React.CSSProperties}
      data-text={href ? true : undefined}
      href={href ?? `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ""}`}
      target={href ? undefined : "_blank"}
      rel={href ? undefined : "noopener noreferrer"}
      aria-label={href ? undefined : pt ? "Falar no WhatsApp" : "Talk on WhatsApp"}
    >
      {!href && <WhatsAppIcon />}
      <span className={styles.label}>{label ? (pt ? label.pt : label.en) : pt ? "Fale Comigo" : "Talk To Me"}</span>
    </a>
  );
}
