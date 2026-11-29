"use client";

import { useEffect, useState } from "react";
import { CONTACT as CONTACT_SRC } from "@/content/contact";
import { EMAIL, WHATSAPP } from "@/components/about/ContactButton";
import LangSwitch from "@/components/lang/LangSwitch";
import { useTr } from "@/lib/i18n";
import styles from "./Contact.module.css";

/*
 * /contact — "What's your Project?" (reached from the fixed pill and the
 * "Let's Make a Project!" button in About). Black sheet with scanlines and
 * the four guide columns of the main page; info on the left, form on the right
 * (stacked on phones: title, form, then the info rows).
 */
const WHATSAPP_SHOWN = "+55 21 96784-9102";
const INSTAGRAM = "https://www.instagram.com/dario.motion/";

/** Rio time, refreshed every 20 s ("" until mounted, so server and client agree). */
function useRioTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Contact() {
  const C = useTr(CONTACT_SRC);
  const time = useRioTime();
  const [type, setType] = useState<number | null>(null);

  // Back: to where the visitor came from on the portfolio, else to the home page.
  const back = (e: React.MouseEvent) => {
    try {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    } catch {}
  };

  /** The filled-in form as one message. */
  const compose = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const M = C.message;
    const lines = [M.hello, "", `${M.name}: ${v("name")}`];
    if (v("email")) lines.push(`${M.email}: ${v("email")}`);
    if (v("company")) lines.push(`${M.company}: ${v("company")}`);
    if (type !== null) lines.push(`${M.type}: ${C.form.types[type]}`);
    if (v("message")) lines.push("", `${M.about}: ${v("message")}`);
    return lines.join("\n");
  };

  const send = (via: "whatsapp" | "mail", form: HTMLFormElement | null) => {
    if (!form || !form.reportValidity()) return;
    const text = compose(form);
    const url =
      via === "whatsapp"
        ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
        : `mailto:${EMAIL}?subject=${encodeURIComponent(C.message.subject)}&body=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className={styles.page}>
      <div className={styles.guides} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header className={styles.top}>
        <div className={styles.actions}>
          <LangSwitch className={styles.lang} />
          {/* A full load on purpose: the home page expects a fresh start (loader, hero intro). */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className={styles.back} onClick={back}>
            <span className={styles.arrow} aria-hidden="true">←</span>
            {C.back}
          </a>
        </div>
      </header>

      <div className={styles.grid}>
        <section className={styles.head}>
          <p className={styles.label}>{C.label}</p>
          <h1 className={styles.title}>
            {C.title[0]}
            <br />
            <span className={styles.red}>{C.title[1]}</span>
          </h1>
          <p className={styles.intro}>{C.intro}</p>
        </section>

        <ul className={styles.rows}>
          <li><a className={styles.row} href={`mailto:${EMAIL}`}>
            <span className={styles.rowLabel}>{C.rows.email}</span>
            <span className={styles.rowValue}>{EMAIL}</span>
            <span className={styles.go} aria-hidden="true">↗</span>
          </a></li>
          <li><a className={styles.row} href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
            <span className={styles.rowLabel}>{C.rows.whatsapp}</span>
            <span className={styles.rowValue}>{WHATSAPP_SHOWN}</span>
            <span className={styles.go} aria-hidden="true">↗</span>
          </a></li>
          <li><a className={styles.row} href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <span className={styles.rowLabel}>{C.rows.instagram}</span>
            <span className={styles.rowValue}>@dario.motion</span>
            <span className={styles.go} aria-hidden="true">↗</span>
          </a></li>
          <li><div className={styles.row}>
            <span className={styles.rowLabel}>{C.rows.time}</span>
            <span className={styles.rowValue}>
              {C.rows.city} — {time || "--:--"}
            </span>
            <span className={styles.live} aria-hidden="true" />
          </div></li>
        </ul>

        <form
          id="project-form"
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            send("whatsapp", e.currentTarget);
          }}
        >
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{C.form.name}</span>
            <input className={styles.input} name="name" required autoComplete="name" placeholder={C.form.namePh} />
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{C.form.email}</span>
            <input className={styles.input} name="email" type="email" autoComplete="email" placeholder={C.form.emailPh} />
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{C.form.company}</span>
            <input className={styles.input} name="company" autoComplete="organization" placeholder={C.form.companyPh} />
          </label>
          <fieldset className={styles.field}>
            <legend className={styles.fieldLabel}>{C.form.type}</legend>
            <div className={styles.options}>
              {C.form.types.map((t, i) => (
                <label key={i} className={styles.option}>
                  <input type="radio" name="type" checked={type === i} onChange={() => setType(i)} />
                  <span className={styles.radio} aria-hidden="true" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{C.form.message}</span>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              name="message"
              required
              rows={5}
              placeholder={C.form.messagePh}
              data-lenis-prevent
            />
          </label>
          <div className={styles.submit}>
            <button type="submit" className={styles.send}>
              <span className={styles.dot} aria-hidden="true" />
              {C.form.send}
            </button>
            <button
              type="button"
              className={styles.sendAlt}
              onClick={(e) => send("mail", e.currentTarget.form)}
            >
              {C.form.sendMail}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
