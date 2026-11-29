import styles from "./Marquee.module.css";

/*
 * White strip under the hero: "MIGUEL DARIO • @DARIO.MOTION" and the client
 * logos (black, no background, in /public/clients) repeated, sliding sideways
 * forever (pure CSS). The track holds two identical halves, so moving it by
 * -50% loops without a seam.
 */
type Item = { text: string } | { logo: string; alt: string; w: number };
const ITEMS: Item[] = [
  { text: "Miguel Dario" },
  { text: "@dario.motion" },
  { logo: "/clients/caze.webp", alt: "CazéTV", w: 177 },
  { logo: "/clients/fpf.webp", alt: "FPF", w: 77 },
  { logo: "/clients/lfu.webp", alt: "LFU", w: 163 },
  { logo: "/clients/paulistao.webp", alt: "Paulistão", w: 453 },
  { logo: "/clients/brasileirao.webp", alt: "Brasileirão", w: 92 },
];
const REPEAT = 4;

export default function Marquee() {
  const half = Array.from({ length: REPEAT }, () => ITEMS).flat();
  return (
    <div className={styles.marquee} aria-label="Miguel Dario, @dario.motion. Clients: CazéTV, FPF, LFU, Paulistão, Brasileirão">
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((h) => (
          <span key={h} className={styles.half}>
            {half.map((t, i) => (
              <span key={i} className={"logo" in t ? `${styles.item} ${styles.logoItem}` : styles.item}>
                {"logo" in t ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className={styles.logo} src={t.logo} alt="" width={t.w} height={96} loading="lazy" decoding="async" />
                ) : (
                  t.text
                )}
                <span className={styles.sep}>•</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
