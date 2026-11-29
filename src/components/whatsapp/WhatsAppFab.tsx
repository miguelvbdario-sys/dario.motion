"use client";

import { useEffect, useState } from "react";
import { WHATSAPP, WhatsAppIcon } from "@/components/about/ContactButton";
import { useT } from "@/lib/i18n";
import styles from "./WhatsAppFab.module.css";

/*
 * Fixed WhatsApp button (bottom right): appears once the hero is scrolled past
 * and opens the chat straight away (new tab on desktop, the app on phones).
 * The number lives in ContactButton.tsx (WHATSAPP).
 */
export default function WhatsAppFab() {
  const t = useT();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const check = () => setShown(window.scrollY > window.innerHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <a
      className={styles.fab}
      data-shown={shown || undefined}
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Talk on WhatsApp")}
    >
      <WhatsAppIcon />
    </a>
  );
}
