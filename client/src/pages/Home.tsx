/**
 * Carla Jans – Medisch Pedicure Velserbroek
 * Design: "Aards Wellness" – Organic Warmth
 * Colors: Terracotta (#C4704B), Cream (#F5F0EB), Forest Green (#2C4A3E), Blush (#E8D5CC)
 * Fonts: Playfair Display (display), Nunito (body)
 * ALLEEN echte foto's van Carla (nieuw uniform grijs/wit) + sfeerbeelden zonder personen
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
  Gift,
  CheckCircle,
  ExternalLink,
  Send,
  Loader2,
  User,
  Calendar,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

// ===== REAL PHOTOS OF CARLA (new uniform only) =====
const PHOTOS = {
  // Carla aan het werk met mondkapje - nieuw uniform grijs/wit
  carlaWorking: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028638523/JgWDvZWhPKMCCdGO.jpeg",
  // Carla bij deur met ProVoet bord - nieuw uniform grijs/wit
  carlaDoor: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028638523/IUshKyKltdDeCxKk.jpeg",
  // Carla lachend in praktijk - nieuw uniform grijs/wit
  carlaSmiling: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028638523/wUtxpKHUaCrrQqOm.jpeg",
};

// ===== GENERATED ATMOSPHERE IMAGES (no people) =====
const ATMOSPHERE = {
  heroBg: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/RaRQ8UxdtfH5a2q2ZBAQ4p-img-1_1771981222000_na1fn_aGVyby1iZy13YXJt.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L1JhUlE4VXhkdGZINWEycTJaQkFRNHAtaW1nLTFfMTc3MTk4MTIyMjAwMF9uYTFmbl9hR1Z5YnkxaVp5MTNZWEp0LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=FKE9f21X6axui5fxj6b6k3t52qRRflDP8p9L67znd97jXwZFpE1HQ1wDjkH8jqvsdWvKbSLhA0iOEZyQ3bAYOR0ONBQaVZ5XqRC~B-zPgIQ0nAOCczAf3B4HhZA3TpqzU2G27aj41AO8xcOGo9LNOvnASnLabPwA1vYOQT9blS08GtOIJD9wg-q-mUYfJKK6W5v2mvgNk~kMOcCAamuwU41l6duKHKxaXfJkXwnNmr67KqLiAn6VAaYBUlz-pFoao4j~MPMFZavKNTSMq06cpgpeEt~KD~VrnI5zh5t6YVpWCwI27pzcYJlQ2HFymXK7wB6Z0ckraw0tR6Qc0PQVsg__",
  footCare: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/RaRQ8UxdtfH5a2q2ZBAQ4p-img-3_1771981210000_na1fn_Zm9vdC1jYXJlLWFic3RyYWN0.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L1JhUlE4VXhkdGZINWEycTJaQkFRNHAtaW1nLTNfMTc3MTk4MTIxMDAwMF9uYTFmbl9abTl2ZEMxallYSmxMV0ZpYzNSeVlXTjAuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=H0kcEP9b0cKBVsHmsnBwuzr0OYP2L3Qs95C~-la5Qdk2JFGinZ-G1qQLeskcBnS~OinLGh8v-PrRiQZGkUZYoUzoqyKYgnALBOkViS9NAXFWIH0SSlbu9W5VGHYAkuOTuQolUHkhtYLXOAY41Irh-j5z-XcDFSqSNR6pvWGNW39zd3pcUR6I8DwHzh5KSCpT-byRojBGZ8Fln0lf68pDPzlqIFJ6qYWRN7HKUiO1iQkxW434yFa7MVCHgmdLkbaD3W0owTMX7ix2oc0JcPG3de799S6rSniYolJxCuVYjVTQAR9YA6HxqTnb2zjDYDxG-8Uh1NbfN2QBqej~sn60PA__",
  cadeaubonBg: "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/RaRQ8UxdtfH5a2q2ZBAQ4p-img-2_1771981220000_na1fn_Y2FkZWF1Ym9uLWJn.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L1JhUlE4VXhkdGZINWEycTJaQkFRNHAtaW1nLTJfMTc3MTk4MTIyMDAwMF9uYTFmbl9ZMkZrWldGMVltOXVMV0puLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=P18vPqHwmHlnrNkTZjNEuaVeoYHWRbVgu6fh8oV9480sUX076xXzfdQT7wncgn2stXxWqYrRJUXcPM19o9f1Dk1J8FlrrP4zFIymJjQi3ijta6AjiHdGOcuV~m9Ps0AF3~eIkQBegXFJqjo6yNe5H1Fp22edvV00Gjz4qcNDHLNkijkWNqmHtIGKE0m5v~QfYLhvlD2SkRe0zzb7nueLXN2~cXcM6TYwGRbLHW~~nKoayk6EhomZXlbK~Cr6hAkq6PhFAW9pctUgtC815cQHZJ0t0BXNSed1vgbaPDfP2PSAf7Q-L7MLde~vg8fAe7WxHdz3oKToSCkaTz5JIzoSFA__",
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
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`} style={{ marginTop: "-1px" }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[60px] sm:h-[80px] lg:h-[100px]">
        <path
          d="M0,40 C360,100 720,0 1080,60 C1260,90 1380,40 1440,50 L1440,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

// ==================== NAVIGATION ====================
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();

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
    { href: "#vergoedingen", label: "Vergoedingen" },
    { href: "#cadeaubon", label: "Cadeaubon" },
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
        <div className="hidden lg:flex items-center gap-7">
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
          {isAuthenticated && user?.role === "admin" && (
            <button
              onClick={() => navigate("/admin")}
              className="text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80"
              style={{ fontFamily: "var(--font-body)", color: isScrolled ? "#2C4A3E" : "#fff" }}
            >
              Beheer
            </button>
          )}
          {isAuthenticated && user?.role !== "admin" && (
            <button
              onClick={() => navigate("/mijn-afspraken")}
              className="text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80"
              style={{ fontFamily: "var(--font-body)", color: isScrolled ? "#2C4A3E" : "#fff" }}
            >
              Mijn Afspraken
            </button>
          )}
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
            {isAuthenticated && user?.role === "admin" && (
              <button
                onClick={() => { setIsMobileOpen(false); navigate("/admin"); }}
                className="text-base font-medium py-2 text-left"
                style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
              >
                Beheer paneel
              </button>
            )}
            {isAuthenticated && user?.role !== "admin" && (
              <button
                onClick={() => { setIsMobileOpen(false); navigate("/mijn-afspraken"); }}
                className="text-base font-medium py-2 text-left"
                style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
              >
                Mijn Afspraken
              </button>
            )}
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

// ==================== HERO ====================
function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden">
      {/* Background: warm atmosphere image */}
      <div className="absolute inset-0">
        <img
          src={ATMOSPHERE.heroBg}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C4A3E]/85 via-[#2C4A3E]/60 to-[#2C4A3E]/30" />
      </div>

      <div className="container relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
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

          {/* Real photo of Carla working */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl"
                style={{ backgroundColor: "rgba(196,112,75,0.3)" }}
              />
              <img
                src={PHOTOS.carlaWorking}
                alt="Carla Jans aan het werk als medisch pedicure"
                className="relative rounded-3xl w-full h-[500px] object-cover object-top shadow-2xl"
              />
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

// ==================== TRUST BADGES ====================
function TrustBadges() {
  return (
    <section className="py-8 lg:py-10" style={{ backgroundColor: "#F5F0EB" }}>
      <div className="container">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 lg:gap-16">
          <a href="https://www.provoet.nl" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#2C4A3E" }}>
              <Shield size={22} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}>ProVoet</p>
              <p className="text-xs" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>Erkend Lid</p>
            </div>
          </a>
          <a href="https://www.stichtingprocert.nl" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#C4704B" }}>
              <Award size={22} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}>ProCert (KRP)</p>
              <p className="text-xs" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>Kwaliteitsregister</p>
            </div>
          </a>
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

// ==================== ABOUT ====================
function AboutSection() {
  return (
    <section id="over" className="py-20 lg:py-28" style={{ backgroundColor: "#FDFBF7" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Real photo: Carla lachend in praktijk */}
          <AnimatedSection>
            <div className="relative">
              <div
                className="absolute -top-4 -left-4 w-full h-full rounded-3xl"
                style={{ backgroundColor: "#E8D5CC" }}
              />
              <img
                src={PHOTOS.carlaSmiling}
                alt="Carla Jans in haar praktijk in Velserbroek"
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
              Ontdek het comfort van gezonde voeten – stap binnen en ervaar de expertise van een medische pedicure met passie. Als erkend lid van ProVoet en geregistreerd in het KwaliteitsRegister voor Pedicures (KRP) van ProCert kunt u rekenen op vakkundige en kwalitatieve voetverzorging.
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

// ==================== SERVICES ====================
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

// ==================== TREATMENT ROOM / PRAKTIJK ====================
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
          {/* Real photo: Carla bij deur met ProVoet bord */}
          <AnimatedSection className="order-1 lg:order-2">
            <img
              src={PHOTOS.carlaDoor}
              alt="Carla Jans bij de ingang van haar praktijk met ProVoet-bord"
              className="rounded-3xl w-full h-[350px] lg:h-[450px] object-cover object-top shadow-xl"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ==================== PRICES ====================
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
              Alle prijzen zijn inclusief BTW.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ==================== PROVOET & PROCERT ====================
function QualitySection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#FDFBF7" }}>
      <div className="container">
        <AnimatedSection className="text-center mb-14">
          <span
            className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
          >
            Kwaliteit & Vakmanschap
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
          >
            Erkend en Geregistreerd
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* ProVoet */}
          <AnimatedSection>
            <div
              className="p-8 rounded-2xl h-full"
              style={{ backgroundColor: "#F5F0EB", border: "1px solid rgba(196,112,75,0.15)" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ backgroundColor: "#2C4A3E" }}
              >
                <Shield size={28} className="text-white" />
              </div>
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
              >
                ProVoet
              </h3>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
              >
                ProVoet is de landelijke brancheorganisatie voor de pedicure in Nederland met circa 13.500 leden. Als erkend lid van ProVoet beschik ik over een branche-erkend vakdiploma en volg ik verplichte bij- en nascholing om mijn kennis actueel te houden.
              </p>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
              >
                Leden van ProVoet staan voor kwaliteit, hygiëne en professionaliteit. U kunt erop vertrouwen dat uw behandeling voldoet aan de hoogste branchenormen.
              </p>
              <a
                href="https://www.provoet.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
              >
                Bezoek ProVoet.nl <ExternalLink size={14} />
              </a>
            </div>
          </AnimatedSection>

          {/* ProCert / KRP */}
          <AnimatedSection>
            <div
              className="p-8 rounded-2xl h-full"
              style={{ backgroundColor: "#F5F0EB", border: "1px solid rgba(196,112,75,0.15)" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ backgroundColor: "#C4704B" }}
              >
                <Award size={28} className="text-white" />
              </div>
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
              >
                ProCert – KRP
              </h3>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
              >
                ProCert beheert het KwaliteitsRegister voor Pedicures (KRP). Dit register maakt de kwaliteit in de pedicurebranche inzichtelijk voor zowel cliënten als zorgverzekeraars.
              </p>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
              >
                Als KRP-geregistreerde pedicure voldoe ik aan strenge kwaliteitseisen, beschik ik over de juiste diploma's en volg ik doorlopend bij- en nascholing. Dit is ook een voorwaarde voor vergoeding door veel zorgverzekeraars.
              </p>
              <a
                href="https://www.stichtingprocert.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
              >
                Bezoek ProCert.nl <ExternalLink size={14} />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ==================== INSURANCE / VERGOEDINGEN ====================
function InsuranceSection() {
  return (
    <section id="vergoedingen" className="relative">
      <WaveDivider color="#2C4A3E" />
      <div className="py-20 lg:py-28" style={{ backgroundColor: "#2C4A3E" }}>
        <div className="container">
          <AnimatedSection className="text-center mb-14">
            <span
              className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
            >
              Zorgvergoedingen
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
            >
              Vergoeding door uw zorgverzekeraar
            </h2>
            <p
              className="text-base lg:text-lg max-w-3xl mx-auto"
              style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}
            >
              Een behandeling door een medisch pedicure kan in bepaalde gevallen (gedeeltelijk) vergoed worden vanuit uw basis- of aanvullende verzekering.
            </p>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Basisverzekering */}
            <AnimatedSection>
              <div
                className="p-8 rounded-2xl h-full"
                style={{ backgroundColor: "rgba(245,240,235,0.08)", border: "1px solid rgba(245,240,235,0.12)" }}
              >
                <h3
                  className="text-xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
                >
                  Basisverzekering
                </h3>
                <div className="space-y-3">
                  {[
                    "Vergoeding bij diabetes mellitus met verhoogd risico op voetulcera",
                    "Zorgprofielen 2, 3 en 4 worden vergoed vanuit de basisverzekering",
                    "Zorgprofiel 1 valt onder de aanvullende verzekering",
                    "Een doorverwijzing van uw huisarts is vereist",
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: "#C4704B" }} />
                      <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.8)" }}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Aanvullende verzekering */}
            <AnimatedSection>
              <div
                className="p-8 rounded-2xl h-full"
                style={{ backgroundColor: "rgba(245,240,235,0.08)", border: "1px solid rgba(245,240,235,0.12)" }}
              >
                <h3
                  className="text-xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}
                >
                  Aanvullende verzekering
                </h3>
                <div className="space-y-3">
                  {[
                    "Mogelijk bij reumatoïde artritis, MS, Parkinson of dwarslaesie",
                    "Diabetes zorgprofiel 1 en overige medisch noodzakelijke klachten",
                    "Geen eigen risico bij vergoeding uit aanvullende verzekering",
                    "Vaak is een gecontracteerde medisch pedicure een voorwaarde",
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: "#C4704B" }} />
                      <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.8)" }}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Disclaimer */}
          <AnimatedSection className="mt-10">
            <div
              className="max-w-3xl mx-auto p-6 rounded-2xl text-center"
              style={{ backgroundColor: "rgba(196,112,75,0.15)", border: "1px solid rgba(196,112,75,0.25)" }}
            >
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.85)" }}
              >
                <strong>Let op:</strong> Vergoedingen verschillen per verzekeraar en per polis. Raadpleeg altijd uw eigen zorgverzekeraar voor uw persoonlijke situatie en polisvoorwaarden. Ik help u graag met eventuele vragen over de vergoedingsmogelijkheden.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
      <WaveDivider flip color="#2C4A3E" />
    </section>
  );
}

// ==================== ADVICE ====================
function AdviceSection() {
  return (
    <section id="advies" className="py-20 lg:py-28" style={{ backgroundColor: "#FDFBF7" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection>
            <img
              src={ATMOSPHERE.footCare}
              alt="Voetverzorging producten en materialen"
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
    </section>
  );
}

// ==================== REVIEW ====================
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

// ==================== CADEAUBON ====================
function CadeaubonSection() {
  return (
    <section id="cadeaubon" className="py-20 lg:py-28" style={{ backgroundColor: "#FDFBF7" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <AnimatedSection>
            <span
              className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
            >
              Cadeau
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
            >
              Geef het cadeau
              <br />van verzorgde voeten
            </h2>
            <p
              className="text-base lg:text-lg leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              Iedereen vindt het leuk om een cadeau te ontvangen, maar wat geef je iemand tegenwoordig? Met een cadeaubon voor Carla Jans Pedicure laat je zien dat je om iemand geeft en dat je zijn of haar gezondheid belangrijk vindt.
            </p>
            <p
              className="text-base lg:text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              In overleg met Carla kunt u zelf de waarde van de cadeaubon bepalen. Neem telefonisch contact op om een cadeaubon aan te vragen.
            </p>
            <a
              href="tel:023-7502740"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:scale-[1.03]"
              style={{ backgroundColor: "#C4704B", color: "#fff", fontFamily: "var(--font-body)" }}
            >
              <Gift size={18} />
              Bestel een Cadeaubon
            </a>
          </AnimatedSection>

          {/* Cadeaubon preview */}
          <AnimatedSection>
            <div className="relative">
              <div
                className="rounded-2xl overflow-hidden shadow-2xl"
                style={{ aspectRatio: "16/10" }}
              >
                <div className="relative w-full h-full">
                  <img
                    src={ATMOSPHERE.cadeaubonBg}
                    alt=""
                    className="w-full h-full object-cover"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                    <p
                      className="text-sm tracking-widest uppercase mb-2"
                      style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}
                    >
                      Pedicurepraktijk
                    </p>
                    <h3
                      className="text-3xl sm:text-4xl font-bold mb-1"
                      style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
                    >
                      Carla Jans
                    </h3>
                    <p
                      className="text-sm tracking-widest uppercase mb-6"
                      style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
                    >
                      Medisch Pedicure
                    </p>
                    <div
                      className="w-24 h-[1px] mb-6"
                      style={{ backgroundColor: "#C4704B" }}
                    />
                    <p
                      className="text-2xl font-bold mb-2"
                      style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
                    >
                      Cadeaubon
                    </p>
                    <p
                      className="text-sm"
                      style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
                    >
                      Waarde: in overleg
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ==================== CONTACT FORM ====================
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const sendMut = trpc.contact.send.useMutation({
    onSuccess: () => { setSent(true); setForm({ name: "", email: "", phone: "", message: "" }); },
    onError: (e) => toast.error("Verzenden mislukt: " + e.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMut.mutate(form);
  };

  if (sent) {
    return (
      <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: "rgba(245,240,235,0.08)", border: "1px solid rgba(245,240,235,0.12)" }}>
        <CheckCircle size={40} style={{ color: "#C4704B" }} className="mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}>Bericht verzonden!</h3>
        <p className="text-sm" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.7)" }}>Ik neem zo snel mogelijk contact met u op.</p>
        <button onClick={() => setSent(false)} className="mt-4 text-sm underline" style={{ color: "#C4704B" }}>Nieuw bericht</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl p-6 lg:p-8 space-y-4" style={{ backgroundColor: "rgba(245,240,235,0.08)", border: "1px solid rgba(245,240,235,0.12)" }}>
      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-display)", color: "#F5F0EB" }}>Stuur een bericht</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className="block text-sm font-medium mb-1" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.8)" }}>Naam *</label>
          <input
            id="cf-name" type="text" required
            value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C4704B]"
            placeholder="Uw naam"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="block text-sm font-medium mb-1" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.8)" }}>E-mail *</label>
          <input
            id="cf-email" type="email" required
            value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C4704B]"
            placeholder="uw@email.nl"
          />
        </div>
      </div>
      <div>
        <label htmlFor="cf-phone" className="block text-sm font-medium mb-1" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.8)" }}>Telefoon</label>
        <input
          id="cf-phone" type="tel"
          value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C4704B]"
          placeholder="Uw telefoonnummer"
        />
      </div>
      <div>
        <label htmlFor="cf-message" className="block text-sm font-medium mb-1" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.8)" }}>Bericht *</label>
        <textarea
          id="cf-message" rows={4} required
          value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C4704B] resize-none"
          placeholder="Uw vraag of opmerking..."
        />
      </div>
      <button
        type="submit"
        disabled={sendMut.isPending}
        className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
        style={{ backgroundColor: "#C4704B", color: "#fff", fontFamily: "var(--font-body)" }}
      >
        {sendMut.isPending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {sendMut.isPending ? "Verzenden..." : "Bericht versturen"}
      </button>
    </form>
  );
}

// ==================== CONTACT ====================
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
                    <a href="tel:023-7502740" className="text-base hover:underline block" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      023-7502740
                    </a>
                    <a href="tel:06-53708674" className="text-base hover:underline block" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      06-53708674
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(196,112,75,0.2)" }}
                  >
                    <Mail size={20} style={{ color: "#C4704B" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ fontFamily: "var(--font-body)", color: "#F5F0EB" }}>
                      E-mail
                    </p>
                    <a href="mailto:info@carlajans.nl" className="text-base hover:underline block" style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.75)" }}>
                      info@carlajans.nl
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

            {/* Contact form */}
            <AnimatedSection>
              <ContactForm />
            </AnimatedSection>
          </div>

          {/* Google Maps */}
          <AnimatedSection className="mt-12">
            <div className="rounded-3xl overflow-hidden" style={{ height: "350px" }}>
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
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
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

// ==================== RICH SNIPPETS ====================
function RichSnippets() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.carlajans.nl",
    "name": "Carla Jans Medisch Pedicure",
    "description": "Professionele medisch pedicure praktijk in Velserbroek. Gediplomeerd lid ProVoet en ProCert gecertificeerd.",
    "url": "https://www.carlajans.nl",
    "telephone": "+31235381991",
    "email": "info@carlajans.nl",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "J. Paxtonstraat 77",
      "addressLocality": "Velserbroek",
      "postalCode": "1992 BN",
      "addressCountry": "NL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 52.4325,
      "longitude": 4.6567
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday"], "opens": "08:30", "closes": "18:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "08:30", "closes": "13:00" }
    ],
    "priceRange": "€€",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028638523/IUshKyKltdDeCxKk.jpeg",
    "sameAs": ["https://www.provoet.nl", "https://www.stichtingprocert.nl"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ==================== MAIN HOME PAGE ====================
export default function Home() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FDFBF7" }}>
      <RichSnippets />
      <Navigation />
      <HeroSection />
      <TrustBadges />
      <AboutSection />
      <ServicesSection />
      <TreatmentRoomSection />
      <PricesSection />
      <QualitySection />
      <InsuranceSection />
      <AdviceSection />
      <ReviewSection />
      <CadeaubonSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
