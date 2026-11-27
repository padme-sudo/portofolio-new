"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { certifications, profile } from "@/lib/data";
import MusicPlayer from "./MusicPlayer";

const PHOTOS = [
  { src: "/img/Adit%201.jpeg", alt: "Illustrated portrait of Aditya" },
  { src: "/img/Adit%202.jpeg", alt: "Aditya silhouetted against a sunset" },
  { src: "/img/Adit%203.jpeg", alt: "Portrait of Aditya against a wall of text" },
  { src: "/img/Adit%204.jpeg", alt: "Portrait of Aditya in a dark jacket" },
];

const SKILLS = [
  {
    name: "Frontend",
    tools: "React · Next.js · TypeScript · Tailwind CSS · JavaScript",
    build: "Single-page apps, landing pages, dashboards and accessible UI",
    level: "Advanced",
  },
  {
    name: "Backend & data",
    tools: "Node.js · Supabase · MySQL · Python",
    build: "APIs, authentication, database schemas and integrations",
    level: "Proficient",
  },
  {
    name: "Networking",
    tools: "Cisco · MikroTik · RouterOS · VLAN · VPN · firewall",
    build: "Designed, configured and troubleshot small-to-medium networks",
    level: "Proficient",
  },
  {
    name: "Cyber security",
    tools: "Kali Linux · Nmap · Burp Suite · SQLMap · Metasploit · Wireshark",
    build: "Recon, web and network pentesting, findings and reports",
    level: "Familiar",
  },
];

export default function SwissPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.085, anchors: { offset: -64 } });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const section = document.getElementById("opening");
      const two = section?.querySelector<HTMLElement>(".op-two");
      const rule = section?.querySelector<HTMLElement>(".op-rule");
      if (section && two && rule) {
        const left = section.querySelectorAll(".op-one .op-a .ln__i");
        const right = section.querySelectorAll(".op-one .op-h1 .ln__i, .op-one .op-sub .l-b .ln__i");
        const rows = [...section.querySelectorAll<HTMLElement>(".op-say .l-a")];
        const tiles = section.querySelectorAll(".op-tile");
        const para = section.querySelector(".op-para");
        const slit = () => {
          const width = two.clientWidth;
          const l = (rule.offsetLeft / width) * 100;
          return `inset(0% ${(100 - l - 100 / width).toFixed(3)}% 0% ${l.toFixed(3)}%)`;
        };
        const rise = [150, 240, 190, 280];
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${two.offsetTop}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .to(left, { x: () => -window.innerWidth * 0.08, ease: "power2.in", duration: 0.6 }, 0)
          .to(right, { x: () => window.innerWidth * 0.08, ease: "power2.in", duration: 0.6 }, 0)
          .fromTo(two, { clipPath: slit }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.7, immediateRender: false }, 0.12)
          .fromTo(tiles, { y: (i: number) => rise[i % rise.length] }, { y: 0, ease: "power2.out", duration: 0.62, immediateRender: false }, 0.3)
          .fromTo(para, { y: 70 }, { y: 0, ease: "power2.out", duration: 0.5, immediateRender: false }, 0.42)
          .fromTo(
            rows.map((row) => row.firstElementChild),
            { x: (i: number) => rule.offsetLeft - rows[i].offsetLeft },
            { x: 0, ease: "power3.out", duration: 0.42, stagger: 0.08, immediateRender: false },
            0.5,
          );
      }

      document.querySelectorAll<HTMLElement>('[data-motion~="rule"]').forEach((element) => {
        const tall = element.offsetHeight > element.offsetWidth;
        gsap.fromTo(
          element,
          tall ? { scaleY: 0 } : { scaleX: 0 },
          {
            ...(tall ? { scaleY: 1 } : { scaleX: 1 }),
            transformOrigin: tall ? "50% 0%" : "0% 50%",
            duration: 1.1,
            ease: "power3.inOut",
            immediateRender: false,
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        );
      });

      document.querySelectorAll<HTMLElement>('[data-motion~="post"]').forEach((element) => {
        const side = element.dataset.post === "right" ? 1 : -1;
        gsap.fromTo(
          element,
          { x: 36 * side, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            delay: side === 1 ? 0.12 : 0,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        );
      });

      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) < 4) return;
      setNavHidden(y > lastY.current && y > 140);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(id);
    if (!target) return;
    if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement);
    else target.scrollIntoView();
  };

  const links = [
    { id: "#services", label: "Skills" },
    { id: "#certifications", label: "Certification" },
    { id: "#contact", label: "Contact" },
  ];

  return (
    <>
      <header id="nav" className={`nav${navHidden && !menuOpen ? " is-hidden" : ""}`}>
        <a className="nav__logo" href="#opening" onClick={(e) => goTo(e, "#opening")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="nav__logo-img" src="/icon.png" alt="" width={38} height={38} />
          <span className="sr-only">Aditya Siagian, back to the top</span>
        </a>
        <button
          className="m-btn-3 nav__menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(true)}
        >
          <span className="m-btn-3__label">Menu</span>
        </button>
        <div className="menu" id="menu" data-lenis-prevent hidden={!menuOpen}>
          <span className="menu__rule" aria-hidden="true" />
          <div className="menu__top">
            <button className="m-icon menu__close" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>
          <nav aria-label="Main">
            <ul className="menu__list">
              {links.map((link) => (
                <li key={link.id}><a className="m-link-3" href={link.id} onClick={(e) => goTo(e, link.id)}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="menu__foot">
            <p className="m-text-3">Indonesia · Open to new work</p>
            <p className="m-text-3"><a className="m-link" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p className="m-text-3"><a className="m-link" href={profile.instagram} target="_blank" rel="noreferrer">Instagram · _adityasiagian</a></p>
          </div>
        </div>
      </header>

      <main>
        <section id="opening" className="op">
          <div className="op-one">
            <span className="l-rule op-rule" aria-hidden="true" />
            <p className="m-text-3 op-where l-b"><span>Indonesia</span><span>Software · Network · Security</span></p>
            <div className="op-head">
              <div className="op-name">
                <p className="m-text-3 op-what">Frontend, networks &amp; security</p>
                <h1 className="m-text-2 op-h1">
                  <span className="ln"><span className="ln__i">Aditya</span></span>{" "}
                  <span className="ln"><span className="ln__i">Siagian</span></span>
                </h1>
              </div>
              <p className="m-text-2 op-sub">
                <span className="ln l-a op-a"><span className="ln__i">Interfaces built</span></span>
                <span className="ln l-a op-a"><span className="ln__i">with care,</span></span>
                <span className="ln l-b"><span className="ln__i">networks kept</span></span>
                <span className="ln l-b op-in"><span className="ln__i">secure.</span></span>
              </p>
              <div className="op-foot">
                <div className="op-level" aria-hidden="true"><span className="op-level__bubble" /></div>
                <div className="op-actions">
                  <a className="m-btn" href="#contact" onClick={(e) => goTo(e, "#contact")}><span className="m-btn__label">Get in touch</span></a>
                  <a className="m-link" href="#services" onClick={(e) => goTo(e, "#services")}>See my skills</a>
                  <a className="m-btn-3" href="/games"><span className="m-btn-3__label">Play Games</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="op-two">
            <ul className="op-tiles">
              {PHOTOS.map((photo) => (
                <li className="op-tile" key={photo.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="m-photo" src={photo.src} alt={photo.alt} width={420} height={420} loading="lazy" />
                </li>
              ))}
            </ul>
            <p className="m-text op-para l-b">
              Passionate about building digital experiences and exploring the world of technology. I focus on frontend development, networking, and cybersecurity turning creative ideas into functional solutions through modern web technologies, network infrastructure, and ethical hacking.
            </p>
            <p className="m-text-2 op-say">
              <span className="ln"><span className="ln__i l-left">the</span><span className="ln__i">best</span></span>
              <span className="ln l-a"><span className="ln__i">interfaces are the</span></span>
              <span className="ln l-a"><span className="ln__i">quiet ones.</span></span>
            </p>
          </div>
        </section>

        <section id="services" className="sv">
          <h2 className="m-text-2 sv-h"><span className="l-a">What I</span><span className="l-b">work</span><span className="l-b sv-in">with.</span></h2>
          <div className="sv-ledger">
            <span className="l-rule sv-rule" aria-hidden="true" data-motion="rule" />
            <div className="l-ledger sv-head m-text-3" aria-hidden="true"><span>Skill</span><span>Tools</span><span>What I build</span><span>Level</span></div>
            <ul className="sv-rows">
              {SKILLS.map((skill) => (
                <li className="l-ledger sv-row" key={skill.name}>
                  <h3 className="m-text-4 sv-name">{skill.name}</h3>
                  <p className="m-text sv-send" data-motion="post"><span className="sr-only">Tools: </span>{skill.tools}</p>
                  <p className="m-text sv-return" data-motion="post" data-post="right"><span className="sr-only">What I build: </span>{skill.build}</p>
                  <p className="m-text-3 sv-often">{skill.level}</p>
                  <span className="sv-line" aria-hidden="true" data-motion="rule" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="certifications" className="sv">
          <h2 className="m-text-2 sv-h"><span className="l-a">Certified,</span><span className="l-b">not just</span><span className="l-b sv-in">claimed.</span></h2>
          <div className="sv-ledger">
            <span className="l-rule sv-rule" aria-hidden="true" data-motion="rule" />
            <div className="l-ledger sv-head m-text-3" aria-hidden="true"><span>Certification</span><span>Issuer</span><span>Focus</span><span>Year</span></div>
            <ul className="sv-rows">
              {certifications.map((cert) => (
                <li className="l-ledger sv-row" key={cert.title}>
                  <h3 className="m-text-4 sv-name">{cert.title}</h3>
                  <p className="m-text sv-send" data-motion="post"><span className="sr-only">Issuer: </span>{cert.issuer}</p>
                  <p className="m-text sv-return" data-motion="post" data-post="right"><span className="sr-only">Focus: </span>MikroTik routing, switching and network configuration</p>
                  <p className="m-text-3 sv-often">{cert.year}</p>
                  <span className="sv-line" aria-hidden="true" data-motion="rule" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="ct">
          <p className="m-text-2 ct-clock"><span aria-hidden="true">(</span><span>Remote</span><span className="sr-only"> to </span><span className="ct-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="m-photo" src="/img/Adit%205.jpeg" alt="Aditya's cat" width={160} height={240} loading="lazy" />
          </span><span>worldwide</span><span aria-hidden="true">)</span></p>
          <p className="m-text-3 ct-days">Available for freelance and collaboration · Indonesia</p>
          <div className="ct-grid">
            <span className="l-rule ct-rule" aria-hidden="true" />
            <dl className="ct-lines">
              <div data-motion="post"><dt className="m-text-3">Email</dt><dd className="m-text"><a className="m-link" href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
              <div data-motion="post"><dt className="m-text-3">GitHub</dt><dd className="m-text"><a className="m-link" href={profile.github} target="_blank" rel="noreferrer">padme-sudo</a></dd></div>
              <div data-motion="post"><dt className="m-text-3">LinkedIn</dt><dd className="m-text"><a className="m-link" href={profile.linkedin} target="_blank" rel="noreferrer">adityasiagian</a></dd></div>
              <div data-motion="post"><dt className="m-text-3">Instagram</dt><dd className="m-text"><a className="m-link" href={profile.instagram} target="_blank" rel="noreferrer">_adityasiagian</a></dd></div>
              <div data-motion="post"><dt className="m-text-3">Based in</dt><dd className="m-text">{profile.location}</dd></div>
            </dl>
            <div className="ct-right">
              <h2 className="m-text-2 ct-h"><span>Let&apos;s build</span> <span className="ct-h2">something.</span></h2>
              <div className="ct-form">
                <a className="m-btn" href={`mailto:${profile.email}`}><span className="m-btn__label">Start a conversation</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="ft">
        <div className="ft-inner">
          <div className="ft-top">
            <p className="m-text-3 ft-tag">Aditya Siagian<br />Frontend developer, network engineer, security enthusiast</p>
            <nav aria-label="Footer">
              <ul className="ft-links m-text">
                {links.map((link) => <li key={link.id}><a className="m-link" href={link.id} onClick={(e) => goTo(e, link.id)}>{link.label}</a></li>)}
              </ul>
            </nav>
            <ul className="ft-icons">
              <li><a className="m-icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg></a></li>
              <li><a className="m-icon" href={`mailto:${profile.email}`} aria-label="Email"><svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7" /></svg></a></li>
              <li><a className="m-icon" href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a></li>
              <li><MusicPlayer /></li>
            </ul>
          </div>
          <p className="m-text-2 ft-word" style={{ "--len": 6 } as React.CSSProperties}><span className="ft-a">adi</span><span className="ft-b">tya</span></p>
          <div className="ft-bottom m-text-3"><span>© 2026 Aditya Siagian · Built with Next.js</span><a className="m-link" href="#opening" onClick={(e) => goTo(e, "#opening")}>Back to the top</a></div>
        </div>
        <div className="ghost m-text-2" aria-hidden="true"><span className="ghost__a">adi</span><span className="ghost__b">tya</span></div>
      </footer>
    </>
  );
}
