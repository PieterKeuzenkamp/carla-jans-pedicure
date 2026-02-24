/**
 * Carla Jans – Medisch Pedicure Velserbroek
 * Design: "Aards Wellness" – Organic Warmth
 * Colors: Terracotta (#C4704B), Cream (#F5F0EB), Forest Green (#2C4A3E), Blush (#E8D5CC)
 * Fonts: Playfair Display (display), Nunito (body)
 */

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Star,
  Shield,
  Award,
  Scissors,
  Heart,
  Sparkles,
  Hand,
  Menu,
  X,
} from "lucide-react";

// Image URLs
const IMAGES = {
  hero: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/MPOz5nBvycQI6yaV5HZe2q-img-1_1771966932000_na1fn_aGVyby1wZWRpY3VyZQ.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L01QT3o1bkJ2eWNRSTZ5YVY1SFplMnEtaW1nLTFfMTc3MTk2NjkzMjAwMF9uYTFmbl9hR1Z5Ynkxd1pXUnBZM1Z5WlEuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=pOWAKAtFGm8pAe68gmjIPoOyEBNlOC-T78NiipnlWI~huaoh2w4LxfqLIEoXo2n9DLOe2AHK~moGe5~ZZ8JcLH09qMKCO~UlZnYh67kJJFxK7UUMWpUS4oTVNBwaV15xxR4yLs6ZF45kswbuVGhufu41iM8B9-HqM9RVeGcpuHowPWrNFeobU1F4TrNERl8H3oU7Lu7EJ7SdlTrx1F3OI3tNpXcFlOvWjDOC9-DiuXg-yLGkmO59Q6EYAhkYRNc93KBDLICresMXfe58M-RCu--Hn40BsC-1dliWcjAtXLsdU9JF3t7nfU2OGTr4oFV-~THTRL0rPnzkup84IfwoPQ__",
  about: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/MPOz5nBvycQI6yaV5HZe2q-img-2_1771966923000_na1fn_YWJvdXQtY2FybGE.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L01QT3o1bkJ2eWNRSTZ5YVY1SFplMnEtaW1nLTJfMTc3MTk2NjkyMzAwMF9uYTFmbl9ZV0p2ZFhRdFkyRnliR0UuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=otM5Q7F~xma54zKgC4VXq6reYUgeuoIcCMubMPlSKhRKIUzc9dGSwmGEY0ggDXcJeT96gVOObr~1IFgk7pR8pmaCLU4rKD4F5wRebShkb-OnhMAckbAxyfc8rkMJTR~SNB142E2lL795RYL1g3CsU9EhegPxnEXL1xiWfRpXXEBge0S4RTdCPc-HN6jmDQ9~XhXjP2BnhmtAIwQhwv9P5fx~z9AUoL7-cQfjIcjZuPiSOzdl3ROMgZfBQY8PI-tJHh5p7i0yfytd70Bm5ddDwG6TExdF7nvHNa9HRjbXFaFds6wQ4VBQkLA2HWClEnHNW0jezTvZHiUd794QIZlYqw__",
  treatmentRoom: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/MPOz5nBvycQI6yaV5HZe2q-img-3_1771966930000_na1fn_dHJlYXRtZW50LXJvb20.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L01QT3o1bkJ2eWNRSTZ5YVY1SFplMnEtaW1nLTNfMTc3MTk2NjkzMDAwMF9uYTFmbl9kSEpsWVhSdFpXNTBMWEp2YjIwLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ZAymuknv68dac4ZGYSYf6swoJaHpffPphljepsiaDNV0TGix-StPvG3Ea3ukvZrXUJXnPYWdvHUGacwLypPjhGsjtIFWKm24m6NKHl1lB67-taobLPV0XHq2QLITISP283Wfjp-YQA0hXFReZW9kPpt1FqY-dJz1bwN07n3AGgfb6bg0HnrR7fGmQNFmLynNZlgQT0sudPkjsREpWY~4cSPIPmXO9euQ7Sjm-iSh6-uhDbGGc8GY37Ro0LTUTgm1a7MPrGSWLCndSY9QwsNSzvZ7XNd8afBJ4elxnKhjXWLR-joB-lsVhd~hKKnN4uTDzqgfs3SmMxBM-ZPuP8ynkQ__",
  footCare: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/MPOz5nBvycQI6yaV5HZe2q-img-4_1771966925000_na1fn_Zm9vdC1jYXJlLWRldGFpbA.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L01QT3o1bkJ2eWNRSTZ5YVY1SFplMnEtaW1nLTRfMTc3MTk2NjkyNTAwMF9uYTFmbl9abTl2ZEMxallYSmxMV1JsZEdGcGJBLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=bf5XRsLENDVLQ4JblcFd0ocd4t8fQvcy0qX4TcyUjYQZhFmMWOGcWQnhxJ-WjH3De7JRW6D5OlntSy7y159WHPAu~uH5PwSP1ZtSsI70U1pNCIDPPtCKNtuKviGiD4mSMJkNgDFlOX05TN1p4O6ZJwn~~BUspQvvhhLPdcg4ecHIDE7wXgzP9HAYnsfZ9NNRdjjnRO-Aor8H1gNM6KN-W5kgPs93o0QmttRsko9DHOnuoAowL2-uojqePIhUBhBFP5ZXIRVc-2VUeZLKRiKNf9lZBtcK73~t-ZO9N93Bia1hNGFdnUqKnEAAQlALgaWKd4u768yaR~XAic3xF0nBhA__",
  velserbroek: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/MPOz5nBvycQI6yaV5HZe2q-img-5_1771966932000_na1fn_dmVsc2VyYnJvZWstbmF0dXJl.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L01QT3o1bkJ2eWNRSTZ5YVY1SFplMnEtaW1nLTVfMTc3MTk2NjkzMjAwMF9uYTFmbl9kbVZzYzJWeVluSnZaV3N0Ym1GMGRYSmwuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Ujb2vcisi6KJBfQZu-psU6SCTrMHWyR0d3Rohooul~JUwn4bgSVIrQooiteTUVoatF9xbC5nxaFBZoPelVV93AAHQxrO4Y5xYhz6vyvkaFss6DJseGO1Jlq0w-PYFh2EqLfBd~5lBGXqZCCJdVHybWs4v4eXeWew9lGVysOpo6NCi9nY4UdgX12oaRowc29Hh~jqo3BexNN1XBb9khO9CxRyWmflzno~67pPizdeeNtwR-H6JRfWN2YaaWLk8e8WOFxui8~OZHM5BZEkxQ1Yuf33h6BmzKKT~N4FJOdWWx1lDPn5bgMX6o-agKjAibZtSdLHsah--OG-G5RPVxnGRQ__",
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// Reusable animated section wrapper
function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// SVG Wave divider
function WaveDivider({ flip = false, color = "var(--color-cream)" }: { flip?: boolean; color?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`} style={{ marginTop: flip ? "-1px" : "-1px" }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[60px] sm:h-[80px] lg:h-[100px]">
        <path
          d="M0,40 C360,100 720,0 1080,60 C1260,90 1380,40 1440,50 L1440,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

// Navigation
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#over", label: "Over Mij" },
    { href: "#behandelingen", label: "Behandelingen" },
    { href: "#prijzen", label: "Prijzen" },
    { href: "#advies", label: "Advies" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-warm-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#home" className="flex flex-col">
          <span
            className={`text-2xl lg:text-3xl font-bold transition-colors duration-300`}
            style={{ fontFamily: "var(--font-display)", color: isScrolled ? "#2C4A3E" : "#fff" }}
          >
            Carla Jans
          </span>
          <span
            className={`text-xs lg:text-sm tracking-widest uppercase transition-colors duration-300`}
            style={{ fontFamily: "var(--font-body)", color: isScrolled ? "#C4704B" : "rgba(255,255,255,0.85)" }}
          >
            Medisch Pedicure
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80`}
              style={{
                fontFamily: "var(--font-body)",
                color: isScrolled ? "#2C4A3E" : "#fff",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:023-7502740"
            className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
            style={{
              fontFamily: "var(--font-body)",
              backgroundColor: "#C4704B",
              color: "#fff",
            }}
          >
            Bel Nu
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="lg:hidden p-2"
          style={{ color: isScrolled ? "#2C4A3E" : "#fff" }}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-warm-white/98 backdrop-blur-md shadow-lg border-t border-border"
        >
          <div className="container py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-base font-medium py-2"
                style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:023-7502740"
              className="mt-2 px-5 py-3 rounded-full text-center text-sm font-semibold"
              style={{ backgroundColor: "#C4704B", color: "#fff" }}
            >
              Bel Nu: 023-7502740
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Professionele pedicure behandeling"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C4A3E]/80 via-[#2C4A3E]/50 to-transparent" />
      </div>

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-6"
              style={{ backgroundColor: "rgba(196,112,75,0.9)", color: "#fff", fontFamily: "var(--font-body)" }}
            >
              Velserbroek
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Uw voeten verdienen
              <br />
              <span style={{ color: "#E8D5CC" }}>de beste zorg</span>
            </h1>
            <p
              className="text-lg sm:text-xl text-white/85 mb-8 max-w-lg leading-relaxed"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Professionele medische pedicure in een huiselijke sfeer. Persoonlijk advies en vakkundige behandeling voor gezonde, verzorgde voeten.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="px-8 py-4 rounded-full text-base font-semibold text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
                style={{ backgroundColor: "#C4704B", color: "#fff", fontFamily: "var(--font-body)" }}
              >
                Maak een Afspraak
              </a>
              <a
                href="#behandelingen"
                className="px-8 py-4 rounded-full text-base font-semibold text-center transition-all duration-300 hover:bg-white/20"
                style={{ border: "2px solid rgba(255,255,255,0.6)", color: "#fff", fontFamily: "var(--font-body)" }}
              >
                Bekijk Behandelingen
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={28} className="text-white/60" />
      </motion.div>
    </section>
  );
}

// Trust badges
function TrustBadges() {
  return (
    <section className="py-8 lg:py-10" style={{ backgroundColor: "#F5F0EB" }}>
      <div className="container">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 lg:gap-16">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#2C4A3E" }}>
              <Shield size={22} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}>ProVoet</p>
              <p className="text-xs" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>Erkend Lid</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#C4704B" }}>
              <Award size={22} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}>ProCert</p>
              <p className="text-xs" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>Kwaliteitsregister</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#2C4A3E" }}>
              <Star size={22} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}>5.0 Sterren</p>
              <p className="text-xs" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>Google Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="over" className="py-20 lg:py-28" style={{ backgroundColor: "#FDFBF7" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <AnimatedSection>
            <div className="relative">
              <div
                className="absolute -top-4 -left-4 w-full h-full rounded-3xl"
                style={{ backgroundColor: "#E8D5CC" }}
              />
              <img
                src={IMAGES.about}
                alt="Carla Jans - Medisch Pedicure"
                className="relative rounded-3xl w-full h-[500px] lg:h-[600px] object-cover object-top shadow-xl"
              />
            </div>
          </AnimatedSection>

          {/* Text */}
          <AnimatedSection>
            <span
              className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
            >
              Over Mij
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
            >
              Welkom bij
              <br />
              Carla Jans Pedicure
            </h2>
            <p
              className="text-base lg:text-lg leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              Welkom op mijn medische pedicurepraktijk in Velserbroek! Mijn toewijding aan voetverzorging strekt zich uit naar zowel jonge als oudere cliënten. Of het nu in mijn huiselijke praktijk is of bij u thuis, ik sta klaar om persoonlijk advies te bieden en uw voeten de zorg te geven die ze verdienen.
            </p>
            <p
              className="text-base lg:text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              Ontdek het comfort van gezonde voeten – stap binnen en ervaar de expertise van een medische pedicure met passie. Als erkend lid van ProVoet en geregistreerd bij ProCert kunt u rekenen op vakkundige en kwalitatieve voetverzorging.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
                style={{ backgroundColor: "#C4704B", color: "#fff", fontFamily: "var(--font-body)" }}
              >
                <Phone size={16} />
                Neem Contact Op
              </a>
              <a
                href="#behandelingen"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300"
                style={{ border: "2px solid #2C4A3E", color: "#2C4A3E", fontFamily: "var(--font-body)" }}
              >
                Mijn Behandelingen
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const services = [
    {
      icon: <Scissors size={28} />,
      title: "Basisbehandeling",
      description: "Volledige voetverzorging inclusief nagels knippen, eelt verwijderen, en een ontspannende voetmassage.",
    },
    {
      icon: <Sparkles size={28} />,
      title: "Likdoorns & Eelt",
      description: "Vakkundig weghalen van likdoorns en overtollig eelt voor direct verlichting en comfort.",
    },
    {
      icon: <Hand size={28} />,
      title: "Nagelregulering",
      description: "Bij ingroeiende nagels wordt een nagelbeugel geplaatst die ervoor zorgt dat uw nagel weer goed uitgroeit.",
    },
    {
      icon: <Heart size={28} />,
      title: "Nagelreparatie",
      description: "Beschadigde of niet volgroeide nagels worden gerepareerd met acryl of gel voor een natuurlijk resultaat.",
    },
    {
      icon: <Shield size={28} />,
      title: "Orthese",
      description: "Op maat gemaakte siliconen orthese om druk te verlagen en verminderen bij pijnlijke plekken.",
    },
    {
      icon: <Star size={28} />,
      title: "Verwenbehandeling",
      description: "Een uitgebreide behandeling met extra aandacht en verzorging. Ideaal als cadeau of voor uzelf.",
    },
  ];

  return (
    <section id="behandelingen" className="relative">
      <WaveDivider color="#2C4A3E" />
      <div className="py-20 lg:py-28" style={{ backgroundColor: "#2C4A3E" }}>
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <span
              className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
            >
              Behandelingen
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
            >
              Wat kan ik voor u doen?
            </h2>
            <p
              className="text-base lg:text-lg max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}
            >
              Van een reguliere basisbehandeling tot specialistische nagelregulering – uw voeten zijn bij mij in goede handen.
            </p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: "rgba(245,240,235,0.08)", border: "1px solid rgba(245,240,235,0.12)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-[#C4704B]"
                  style={{ backgroundColor: "rgba(196,112,75,0.2)", color: "#C4704B" }}
                >
                  <span className="group-hover:text-white transition-colors duration-300">{service.icon}</span>
                </div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.7)" }}
                >
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <WaveDivider flip color="#2C4A3E" />
    </section>
  );
}

// Treatment Room Section
function TreatmentRoomSection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#FDFBF7" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection className="order-2 lg:order-1">
            <span
              className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
            >
              De Praktijk
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
            >
              Een huiselijke sfeer
              <br />voor uw behandeling
            </h2>
            <p
              className="text-base lg:text-lg leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              Mijn praktijk aan de J. Paxtonstraat in Velserbroek biedt een rustige, huiselijke omgeving waar u zich direct op uw gemak voelt. Met professionele apparatuur en een persoonlijke aanpak staat uw comfort voorop.
            </p>
            <p
              className="text-base lg:text-lg leading-relaxed"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              Kan ik niet bij u langskomen? Geen probleem – ik bied ook behandelingen aan huis aan. Neem contact op om de mogelijkheden te bespreken.
            </p>
          </AnimatedSection>
          <AnimatedSection className="order-1 lg:order-2">
            <img
              src={IMAGES.treatmentRoom}
              alt="Behandelruimte Carla Jans Pedicure"
              className="rounded-3xl w-full h-[350px] lg:h-[450px] object-cover shadow-xl"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// Prices Section
function PricesSection() {
  const prices = [
    { name: "Basisbehandeling", price: "€ 37,00", description: "Volledige voetverzorging" },
    { name: "Basisbehandeling risicovoet", price: "€ 39,00", description: "Aangepaste behandeling" },
    { name: "Verwenbehandeling", price: "€ 45,00", description: "Extra uitgebreide verzorging" },
    { name: "Nagelbeugel icm behandeling", price: "€ 19,00", description: "Bij ingroeiende nagels" },
    { name: "Nagelbeugel (los)", price: "€ 24,00", description: "Zonder basisbehandeling" },
    { name: "Orthese", price: "v/a € 13,00", description: "Op maat gemaakt" },
    { name: "Nagelreparatie icm behandeling", price: "€ 20,00", description: "Acryl of gel" },
    { name: "Nagelreparatie (los)", price: "€ 23,00", description: "Zonder basisbehandeling" },
    { name: "Nagels lakken", price: "€ 7,00", description: "1 laag incl. topcoat" },
    { name: "Deelbehandeling", price: "v/a € 25,00", description: "Op afspraak" },
  ];

  return (
    <section id="prijzen" className="py-20 lg:py-28" style={{ backgroundColor: "#F5F0EB" }}>
      <div className="container">
        <AnimatedSection className="text-center mb-16">
          <span
            className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
          >
            Tarieven
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
          >
            Prijsoverzicht
          </h2>
          <p
            className="text-base lg:text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
          >
            Transparante prijzen voor al mijn behandelingen. Heeft u vragen? Neem gerust contact op.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <div className="rounded-3xl overflow-hidden shadow-lg" style={{ backgroundColor: "#FDFBF7" }}>
              {prices.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-6 sm:px-8 py-5 transition-colors duration-200 hover:bg-[#E8D5CC]/30"
                  style={{ borderBottom: i < prices.length - 1 ? "1px solid rgba(196,112,75,0.12)" : "none" }}
                >
                  <div>
                    <p
                      className="font-semibold text-base"
                      style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="text-sm mt-0.5"
                      style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}
                    >
                      {item.description}
                    </p>
                  </div>
                  <span
                    className="font-bold text-lg whitespace-nowrap ml-4"
                    style={{ fontFamily: "var(--font-display)", color: "#C4704B" }}
                  >
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
            <p
              className="text-center mt-6 text-sm"
              style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}
            >
              Alle prijzen zijn inclusief BTW. Cadeaubonnen beschikbaar – waarde in overleg.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// Advice Section
function AdviceSection() {
  return (
    <section id="advies" className="relative">
      <div className="py-20 lg:py-28" style={{ backgroundColor: "#FDFBF7" }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <img
                src={IMAGES.footCare}
                alt="Voetverzorging tips"
                className="rounded-3xl w-full h-[350px] lg:h-[450px] object-cover shadow-xl"
              />
            </AnimatedSection>
            <AnimatedSection>
              <span
                className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
                style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
              >
                Pedicure Advies
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold mb-6 leading-tight"
                style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
              >
                Tips voor gezonde voeten
              </h2>
              <div className="space-y-4">
                {[
                  "Was uw voeten liever niet met zeep – dit droogt de huid uit. Gebruik een speciale voetencreme.",
                  "Droog uw voeten goed af, vooral tussen de tenen, en trek niet direct uw sokken aan.",
                  "Voorkom ingroeiende teennagels door de nagels niet te kort te knippen.",
                  "Draag geen knellende schoenen – koop schoenen aan het einde van de dag wanneer uw voeten iets meer opgezwollen zijn.",
                  "Let op de breedte van de schoen, dit is net zo belangrijk als de lengte.",
                  "Bij kloven: laat u door uw pedicure behandelen om veel pijn te voorkomen.",
                ].map((tip, i) => (
                  <div key={i} className="flex gap-3">
                    <div
                      className="w-2 h-2 rounded-full mt-2.5 shrink-0"
                      style={{ backgroundColor: "#C4704B" }}
                    />
                    <p
                      className="text-base leading-relaxed"
                      style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
                    >
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

// Review Section
function ReviewSection() {
  return (
    <section className="py-16 lg:py-20" style={{ backgroundColor: "#F5F0EB" }}>
      <div className="container">
        <AnimatedSection className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="#C4704B" className="text-[#C4704B]" />
            ))}
          </div>
          <blockquote
            className="text-xl lg:text-2xl italic mb-6 leading-relaxed"
            style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
          >
            "Ondanks drukte toch nog even zere teen repareren TOP! Wordt zeker vaste klant in de toekomst! Dankjewel Carla!!"
          </blockquote>
          <p
            className="font-semibold text-base"
            style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
          >
            Paul Dekker
          </p>
          <p
            className="text-sm mt-1"
            style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}
          >
            Google Review – 5 sterren
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="relative">
      <WaveDivider color="#2C4A3E" />
      <div className="py-20 lg:py-28" style={{ backgroundColor: "#2C4A3E" }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact info */}
            <AnimatedSection>
              <span
                className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
                style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
              >
                Contact
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
                style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
              >
                Neem contact op
              </h2>
              <p
                className="text-base lg:text-lg mb-10 leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}
              >
                Heeft u vragen of wilt u een afspraak maken? Neem gerust contact met mij op. Alles is bespreekbaar.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(196,112,75,0.2)" }}
                  >
                    <Phone size={20} style={{ color: "#C4704B" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ fontFamily: "var(--font-body)", color: "#F5F0EB" }}>
                      Telefoon
                    </p>
                    <a href="tel:023-7502740" className="text-base hover:underline" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      023-7502740
                    </a>
                    <br />
                    <a href="tel:06-53708674" className="text-base hover:underline" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      06-53708674
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(196,112,75,0.2)" }}
                  >
                    <MapPin size={20} style={{ color: "#C4704B" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ fontFamily: "var(--font-body)", color: "#F5F0EB" }}>
                      Adres
                    </p>
                    <p className="text-base" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      J. Paxtonstraat 77
                      <br />
                      1992 BN Velserbroek
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(196,112,75,0.2)" }}
                  >
                    <Clock size={20} style={{ color: "#C4704B" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ fontFamily: "var(--font-body)", color: "#F5F0EB" }}>
                      Bereikbaar
                    </p>
                    <p className="text-base" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      Ma t/m do: 8:30 – 18:00
                      <br />
                      Vrijdag: 8:30 – 13:00
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Map / CTA card */}
            <AnimatedSection>
              <div
                className="rounded-3xl p-8 lg:p-10 h-full flex flex-col justify-between"
                style={{ backgroundColor: "rgba(245,240,235,0.08)", border: "1px solid rgba(245,240,235,0.12)" }}
              >
                {/* Map embed */}
                <div className="rounded-2xl overflow-hidden mb-8 h-[250px] lg:h-[300px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2430.5!2d4.6567!3d52.4325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c5f0a0a0a0a0a0%3A0x0!2sJ.+Paxtonstraat+77%2C+1992+BN+Velserbroek!5e0!3m2!1snl!2snl!4v1700000000000!5m2!1snl!2snl"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Locatie Carla Jans Pedicure"
                  />
                </div>

                <div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
                  >
                    Cadeaubon
                  </h3>
                  <p
                    className="text-sm mb-6 leading-relaxed"
                    style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.7)" }}
                  >
                    Op zoek naar een origineel cadeau? Met een cadeaubon voor Carla Jans Pedicure laat u zien dat u om iemand geeft. De waarde bepaalt u zelf in overleg.
                  </p>
                  <a
                    href="tel:023-7502740"
                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:scale-[1.02]"
                    style={{ backgroundColor: "#C4704B", color: "#fff", fontFamily: "var(--font-body)" }}
                  >
                    <Phone size={18} />
                    Bel voor een Afspraak
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-10" style={{ backgroundColor: "#1E3A30" }}>
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
            >
              Carla Jans
            </p>
            <p
              className="text-sm"
              style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.5)" }}
            >
              Medisch Pedicure – Velserbroek
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://www.provoet.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:underline"
              style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.6)" }}
            >
              ProVoet
            </a>
            <a
              href="https://www.stichtingprocert.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:underline"
              style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.6)" }}
            >
              ProCert
            </a>
          </div>
          <p
            className="text-sm"
            style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.4)" }}
          >
            &copy; {new Date().getFullYear()} Pedicurepraktijk Carla Jans
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Home Page
export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FDFBF7" }}>
      <Navigation />
      <HeroSection />
      <TrustBadges />
      <AboutSection />
      <ServicesSection />
      <TreatmentRoomSection />
      <PricesSection />
      <AdviceSection />
      <ReviewSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
