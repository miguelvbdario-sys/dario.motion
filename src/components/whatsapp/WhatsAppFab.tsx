"use client";

import { useEffect, useState } from "react";
import { WHATSAPP, WhatsAppIcon } from "@/components/about/ContactButton";
import { useLang } from "@/lib/i18n";
import styles from "./WhatsAppFab.module.css";

/*
 * Fixed WhatsApp pill (bottom right, black, "Talk to me"): shown between the hero and About me;
 * and opens the chat straight away (new tab on desktop, the app on phones).
 * The number lives in ContactButton.tsx (WHATSAPP).
 */
/** accent: hover colour (main page red, course purple). */
export default function WhatsAppFab({ accent = "#e60000", label }: { accent?: string; label?: { en: string; pt: string } }) {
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
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={pt ? "Falar no WhatsApp" : "Talk on WhatsApp"}
    >
      <WhatsAppIcon />
      <span className={styles.label}>{label ? (pt ? label.pt : label.en) : pt ? "Fale Comigo" : "Talk to me"}</span>
    </a>
  );
}
