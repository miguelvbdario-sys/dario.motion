import Hero from "@/components/hero/Hero";
import Broadcast from "@/components/broadcast/Broadcast";
import WorksCarousel from "@/components/works-carousel/WorksCarousel";
import About from "@/components/about/About";
import AboutIntro from "@/components/about/AboutIntro";
import Timeline from "@/components/timeline/Timeline";
import Loader from "@/components/loader/Loader";
import ScrollType from "@/components/effects/ScrollType";
import WhatsAppFab from "@/components/whatsapp/WhatsAppFab";

export default function Home() {
  return (
    <main id="main">
      {/* First portrait frame, fetched before the scripts run (as=fetch: the frame player downloads with fetch()). Queries mirror Hero.module.css. */}
      <link
        rel="preload"
        as="fetch"
        crossOrigin="anonymous"
        href="/sequence/hero-look-960/LOOK_049.webp"
        media="(min-width: 768px) and (min-aspect-ratio: 751/1000)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="fetch"
        crossOrigin="anonymous"
        href="/sequence/hero-look-720/LOOK_049.webp"
        media="(max-width: 767px), (max-aspect-ratio: 3/4)"
        fetchPriority="high"
      />

      {/* Loading screen: small face, name and "..."; the hero intro plays once it lifts. */}
      <Loader />

      <Hero />
      {/* Broadcast projects (the interactive scoreboard lives in the Paulistão card). */}
      <Broadcast />
      {/* Works: the side-scrolling carousel of cards. */}
      <ScrollType outline="More" text="Works" index="02" dir={-1} />
      <WorksCarousel />
      {/* From here on the fixed project button hides (WhatsAppFab). */}
      <div id="about-start" aria-hidden="true" />
      <ScrollType text="About me" index="03" />
      {/* Scroll sequence: video cuts, then the name opens into the red of ABOUT. */}
      <AboutIntro />

      {/* About: portrait, intro and contact buttons. */}
      <About />

      {/* Scroll progress as an After Effects timeline, with section markers (and back to top on phones). */}
      <Timeline />
      {/* Fixed "Contact Me" pill: opens /contact. */}
      <WhatsAppFab href="/contact" label={{ en: "Contact Me", pt: "Fale Comigo" }} />
    </main>
  );
}
