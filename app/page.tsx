"use client";

import { useState, useEffect } from "react";
import SectionHeader from "./components/SectionHeader";
import ProgramCard from "./components/ProgramCard";
import FormGroup from "./components/FormGroup";
import FooterOffice from "./components/FooterOffice";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on Escape key (WCAG 2.1)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  // Fade-in on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".fade-in:not(.mission-inner)").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Trigger mission reveal on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelector(".mission-inner")?.classList.add("visible");
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Hero parallax scale on scroll
  useEffect(() => {
    const img = document.querySelector(".hero-bg-img") as HTMLElement | null;
    if (!img) return;
    const onScroll = () => {
      const scrolled = window.scrollY;
      const hero = document.querySelector(".hero") as HTMLElement | null;
      if (!hero) return;
      const heroHeight = hero.offsetHeight;
      const progress = Math.min(scrolled / heroHeight, 1);
      img.style.transform = `scale(${1 + progress * 0.08})`;
      img.style.filter = `brightness(${1 - progress * 0.3})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Skip link (WCAG 2.4.1) */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ── HEADER ── */}
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <a href="/" className="logo-link" aria-label="Family Support Services — home">
            <img src="/logo.png" alt="Family Support Services of the Bay Area" className="logo-img" />
          </a>

          <button
            className="nav-toggle"
            aria-controls="primary-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="hamburger" aria-hidden="true" />
            <span className="hamburger" aria-hidden="true" />
            <span className="hamburger" aria-hidden="true" />
          </button>

          <nav id="primary-nav" className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
            <ul role="list">
              <li><a href="#about" onClick={() => setMenuOpen(false)}>About Us</a></li>
              <li><a href="#programs" onClick={() => setMenuOpen(false)}>Our Programs</a></li>
              <li><a href="#impact" onClick={() => setMenuOpen(false)}>Our Impact</a></li>
              <li><a href="#support" onClick={() => setMenuOpen(false)}>Support Our Work</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a></li>
              <li>
                <a href="#donate" className="nav-donate-btn" onClick={() => setMenuOpen(false)}>
                  Donate Now
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main id="main-content">

        {/* HERO */}
        <section className="hero" aria-labelledby="hero-heading">
          <img src="/hero.jpg" alt="" className="hero-bg-img" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="container hero-content">
            <p className="hero-eyebrow">Serving Bay Area Families Since 1989</p>
            <h1 id="hero-heading">
              Keeping Families<br />Healthy and Intact
            </h1>
            <p className="hero-description">
              Family Support Services provides compassionate, community-based programs
              that strengthen families across Alameda, Contra Costa, and San Francisco counties.
            </p>
            <div className="hero-actions">
              <a href="#programs" className="btn btn-primary">Explore Our Programs</a>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section id="about" className="mission-section" aria-labelledby="mission-heading">
          <div className="container mission-inner fade-in">
            <h2 id="mission-heading" className="mission-heading">
              <span className="title-underline title-underline--teal">Our Mission</span>
            </h2>
            <p className="mission-body">
              We are a nonprofit organization incorporated in 1989, dedicated to supporting
              families and children in the Bay Area through prevention, intervention, and
              community-based services — meeting families where they are and providing the
              care they need to thrive together.
            </p>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programs" className="programs-section" aria-labelledby="programs-heading">
          <div className="container fade-in">
            <SectionHeader
              id="programs-heading"
              title="Our Programs"
              underlineColor="orange"
              description="We offer a range of services designed to meet families where they are and provide the support they need to thrive."
            />
            <ul className="programs-grid" role="list">
              {programs.map((p) => (
                <ProgramCard key={p.title} {...p} />
              ))}
            </ul>
          </div>
        </section>

        {/* DONATE */}
        <section id="donate" className="donate-section" aria-labelledby="donate-heading">
          <div className="container donate-inner fade-in">
            <SectionHeader
              id="donate-heading"
              title="Support Our Work"
              underlineColor="red"
              description="Your donation helps us keep families together and provide critical services to children and caregivers who need them most. Every gift makes a difference."
            />
            <a
              href="https://familysupportservices-bloom.kindful.com/embeds/83238bf5-15dd-45cb-9a28-7cf179f897c0"
              className="btn btn-donate"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Donate to Family Support Services — opens in a new tab"
            >
              Donate Now
            </a>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="newsletter-section" aria-labelledby="newsletter-heading">
          <div className="container newsletter-inner fade-in">
            <SectionHeader
              id="newsletter-heading"
              title="Stay Connected"
              underlineColor="green"
              description="Sign up for our updates and learn how you can get involved."
            />
            <form className="newsletter-form" action="#" method="post" aria-label="Newsletter signup form" noValidate>
              <FormGroup
                label="Full name"
                id="name-input"
                name="name"
                autoComplete="name"
                placeholder="Your full name"
                required
              />
              <FormGroup
                label="Email address"
                id="email-input"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                hint="We respect your privacy. Unsubscribe at any time."
                required
              />
              <button type="submit" className="btn btn-subscribe">Subscribe</button>
            </form>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="site-footer" role="contentinfo" aria-label="Site footer">
        <div className="container footer-grid">

          <div className="footer-brand">
            <img src="/logo.png" alt="Family Support Services of the Bay Area" className="footer-logo-img" />
            <p className="footer-tagline">Keeping Families Healthy and Intact</p>
            <p className="footer-nonprofit">
              A nonprofit organization incorporated in 1989.<br />
              Contributions are tax-deductible.<br />
              <strong>Tax ID: 94-3108205</strong>
            </p>
          </div>

          <FooterOffice
            city="Oakland"
            address="303 Hegenberger Road, Suite 400<br />Oakland, CA 94621"
            phone="(510) 834-2443"
            phoneTel="+15108342443"
            fax="(510) 834-1548"
            email="info@fssba.org"
          />

          <FooterOffice
            city="San Francisco"
            address="205 13th Street, Suite 3150<br />San Francisco, CA 94103"
            phone="(415) 861-4060"
            phoneTel="+14158614060"
            fax="(415) 861-4410"
            email="info@fssba.org"
          />

          <div className="footer-social">
            <h3>Follow Us</h3>
            <ul role="list" className="social-links">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} — opens in new tab`}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>&copy; 2025 Family Support Services of the Bay Area. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ── Data ── */
const programs = [
  {
    title: "Respite & Child Care",
    description: "Intermittent short-term care to parents and caregivers caring for children with special needs in Alameda, Contra Costa, San Francisco, and other Bay Area counties.",
    href: "https://fssba.org/respite-program/",
    color: "#FFD6E0",
  },
  {
    title: "Family Preservation Program",
    description: "Intensive home-based services to San Francisco and Alameda County families whose children are at imminent risk of removal from their homes.",
    href: "https://fssba.org/family-preservation-program/",
    color: "#C8E6FF",
  },
  {
    title: "Kinship Support Services",
    description: "Services for grandparents and relative caregivers in Alameda County who are caring for kin children not in the care of their biological parents.",
    href: "https://fssba.org/kinship-support-services/",
    color: "#C8F5D8",
  },
  {
    title: "Growing Up Strong",
    description: "Works with families of children experiencing emotional, behavioral, or social challenges at home or school, or who have experienced trauma due to family or community violence.",
    href: "https://fssba.org/growing-up-strong/",
    color: "#FFF3C8",
  },
  {
    title: "Kinship Youth Program",
    description: "Serves children and youth ages 8–18 in the care of a kinship caregiver through an enriched, comprehensive year-round program.",
    href: "https://fssba.org/kinship-youth-program/",
    color: "#E8D5FF",
  },
  {
    title: "Seasonal Projects",
    description: "Fundraisers and drives that allow us to provide more comprehensive support to our families throughout the year, including our Holiday Sponsor Program.",
    href: "https://fssba.org/seasonal-projects/",
    color: "#FFE0C8",
  },
];

const socialLinks = [
  { label: "Facebook",  href: "https://www.facebook.com/FamilySupportServicesoftheBayArea" },
  { label: "Instagram", href: "https://www.instagram.com/fss_ba/" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/company/family-support-services-of-the-bay-area" },
  { label: "YouTube",   href: "https://www.youtube.com/@familysupportservicesofthebayarea" },
];
