import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Menu, X, ArrowRight, Phone, Mail, MapPin,
  MessageCircle, Star, Award, Shield, Globe,
  Layers, Droplets, DoorOpen, Wrench, ChevronRight,
  Instagram, Facebook, Twitter, CheckCircle,
} from "lucide-react";

function LogoMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "text-sm" : "text-base"}`}>
      <div className="w-12 h-12 rounded-full bg-black border border-white/20 flex items-center justify-center shrink-0 shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
        <svg viewBox="0 0 64 64" className="w-7 h-7 text-white" fill="currentColor" aria-hidden="true">
          <rect x="20" y="20" width="24" height="24" rx="1.5" />
        </svg>
      </div>
      <div className="leading-none">
        <span className="font-display font-semibold block text-white">Perfect Metal</span>
        <span className="block uppercase tracking-[0.22em] text-xs text-white/65">Glass & Welding</span>
      </div>
    </div>
  );
}

// ── helpers ──────────────────────────────────────────────────────────────────
function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65, delay },
  };
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase font-medium text-accent mb-4">
      <span className="w-6 h-px bg-accent" />
      {children}
    </span>
  );
}

// ── data ─────────────────────────────────────────────────────────────────────
const NAV = ["Home", "About", "Services", "Projects", "Contact"];

const SERVICES = [
  {
    icon: Layers,
    title: "Structural Glass Design",
    desc: "Custom engineered glass installations for facades, curtain walls, and architectural partitions — where beauty meets load-bearing precision.",
    img: "https://images.unsplash.com/photo-1481026469463-66327c86e544?w=600&h=420&fit=crop&auto=format",
    alt: "Structural glass building facade",
  },
  {
    icon: Globe,
    title: "European Aluminium Windows",
    desc: "Premium European-spec aluminium window systems with thermal breaks, suited to Tanzania's coastal climate and international aesthetic standards.",
    img: "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=600&h=420&fit=crop&auto=format",
    alt: "Modern large aluminium window in living room",
  },
  {
    icon: Droplets,
    title: "Frameless Shower Cubicles",
    desc: "Bespoke frameless enclosures in toughened tempered glass paired with rust-proof chrome and stainless fittings for a flawless, minimal finish.",
    img: "https://images.unsplash.com/photo-1638799869566-b17fa794c4de?w=600&h=420&fit=crop&auto=format",
    alt: "Luxury frameless glass shower cubicle",
  },
  {
    icon: Shield,
    title: "Glass Balustrades",
    desc: "Structural glass balustrade systems for staircases, balconies, and terraces — combining full transparency with certified safety ratings.",
    img: "https://images.unsplash.com/photo-1598016894037-d316c9763027?w=600&h=420&fit=crop&auto=format",
    alt: "Modern staircase with glass balustrade",
  },
  {
    icon: DoorOpen,
    title: "Glass Doors",
    desc: "Frameless pivot doors, sliding partitions, and hinged entrance systems in toughened glass with premium hardware for residential and commercial use.",
    img: "https://images.unsplash.com/photo-1549492761-123cdcb927aa?w=600&h=420&fit=crop&auto=format",
    alt: "Stainless framed glass door entrance",
  },
  {
    icon: Wrench,
    title: "Custom Metal Fabrication",
    desc: "Bespoke steel and aluminium structures — from staircases and canopies to gates and decorative metalwork — fabricated and finished in-house.",
    img: "https://images.unsplash.com/photo-1735494033576-9c882e80504c?w=600&h=420&fit=crop&auto=format",
    alt: "Metal fabrication sparks industrial workshop",
  },
];

const PROJECTS = [
  {
    title: "Kariakoo Commercial Tower",
    location: "Kariakoo, Dar es Salaam",
    category: "Structural Glass",
    desc: "Full curtain-wall glass facade across 12 storeys. Engineered glass panels with thermal coating and aluminium framing.",
    img: "https://images.unsplash.com/photo-1479293581560-aee98bb24f7f?w=900&h=680&fit=crop&auto=format",
    alt: "Glass commercial tower facade",
  },
  {
    title: "Masaki Luxury Villa",
    location: "Masaki Peninsula, Dar es Salaam",
    category: "Windows & Balustrades",
    desc: "Floor-to-ceiling European aluminium windows and frameless glass balustrades throughout a 6-bedroom oceanfront residence.",
    img: "https://images.unsplash.com/photo-1638541420159-cadd0634f08f?w=900&h=680&fit=crop&auto=format",
    alt: "Modern luxury villa living room with large windows",
  },
  {
    title: "Oyster Bay Hotel Suites",
    location: "Oyster Bay, Dar es Salaam",
    category: "Shower Cubicles",
    desc: "32 frameless shower enclosures across a boutique hotel renovation — uniform finish, rust-proof hardware, two-week delivery.",
    img: "https://images.unsplash.com/photo-1744869524920-f0efc925b82f?w=900&h=680&fit=crop&auto=format",
    alt: "Luxury hotel bathroom with frameless shower",
  },
  {
    title: "Msasani Office Complex",
    location: "Msasani, Dar es Salaam",
    category: "Glass Doors & Partitions",
    desc: "Open-plan office environment with full-height glass partition walls and frameless pivot entry doors for each suite.",
    img: "https://images.unsplash.com/photo-1523477593243-78bbf626fd3b?w=900&h=680&fit=crop&auto=format",
    alt: "Modern glass office building architecture",
  },
];

const REASONS = [
  {
    icon: Star,
    title: "High Quality Materials",
    desc: "We source only European-grade tempered glass, certified aluminium profiles, and stainless steel hardware built to last decades.",
  },
  {
    icon: Globe,
    title: "Modern European Design",
    desc: "Our design vocabulary follows current European architectural standards — clean lines, minimal frames, and premium finishes.",
  },
  {
    icon: Award,
    title: "Experienced Installation",
    desc: "Over 12 years of field experience. Our installation teams are trained, insured, and methodical in every project phase.",
  },
  {
    icon: Shield,
    title: "Durable Solutions",
    desc: "Rust-proof hardware and UV-resistant coatings ensure every installation performs beautifully in Tanzania's coastal climate.",
  },
  {
    icon: CheckCircle,
    title: "Residential & Commercial",
    desc: "From single-room renovations to multi-storey commercial developments — we scale our process to suit any project size.",
  },
];

const TESTIMONIALS = [
  {
    quote: "Perfect Metal transformed our hotel bathrooms completely. The frameless shower cubicles look stunning and every piece of hardware is still pristine two years on.",
    name: "James Osei",
    role: "General Manager, Oyster Bay Hotel",
    rating: 5,
  },
  {
    quote: "The aluminium windows they installed in our Masaki villa are exceptional. The quality is genuinely European — I've had projects in London and this is on that level.",
    name: "Priya Sharma",
    role: "Private Client, Masaki",
    rating: 5,
  },
  {
    quote: "Professional from the first consultation to final installation. They delivered our commercial facade on time and within budget. We'll use them for every future project.",
    name: "Michael Ngowi",
    role: "Director, Kariakoo Developments Ltd",
    rating: 5,
  },
];

const STATS = [
  { value: "500+", label: "Projects Completed" },
  { value: "12+", label: "Years in Tanzania" },
  { value: "200+", label: "Happy Clients" },
  { value: "6", label: "Service Categories" },
];

// ── component ─────────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      "",
      "Project details:",
      form.message,
    ].join("\n");

    const mailtoLink = `mailto:perfectmetaltz@gmail.com?subject=${encodeURIComponent(
      "Perfect Metal TZ Quote Request"
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  }

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (id === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════
          NAV
      ══════════════════════════════════════════════════════ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(255,255,255,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("Home")} className="group">
            <LogoMark />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`text-sm tracking-wide transition-colors hover:text-accent font-medium ${
                  scrolled ? "text-foreground/80" : "text-white/85"
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo("Contact")}
              className="bg-accent text-accent-foreground px-6 py-2.5 text-sm font-semibold tracking-wide hover:bg-accent/90 transition-colors font-display"
            >
              Get a Quote
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-1 transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-background border-t border-border px-6 py-6 flex flex-col gap-5"
          >
            {NAV.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-left text-foreground/80 hover:text-accent transition-colors text-base font-medium"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo("Contact")}
              className="bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold tracking-wide text-center font-display"
            >
              Get a Quote
            </button>
          </motion.div>
        )}
      </header>

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 bg-foreground">
          <img
            src="https://images.unsplash.com/photo-1759111892854-f62c49692506?w=1920&h=1200&fit=crop&auto=format"
            alt="Modern glass architecture building Tanzania"
            className="w-full h-full object-cover opacity-45"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Gold top border */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-accent" />

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase font-medium text-accent mb-8">
                <span className="w-8 h-px bg-accent" />
                Dar es Salaam, Tanzania
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.02] mb-8"
            >
              Premium Glass
              <br />
              <span className="text-accent">&amp; Metal</span>
              <br />
              Solutions
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-white/75 text-lg sm:text-xl leading-relaxed max-w-xl mb-12"
            >
              Custom structural glass, European aluminium windows, frameless shower cubicles,
              balustrades, and metal fabrication solutions across Tanzania.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => scrollTo("Contact")}
                className="bg-accent text-accent-foreground px-8 py-4 text-sm font-semibold tracking-wide hover:bg-accent/90 transition-colors font-display inline-flex items-center gap-2"
              >
                Request a Quote <ArrowRight size={16} />
              </button>
              <button
                onClick={() => scrollTo("Projects")}
                className="border border-white/40 text-white px-8 py-4 text-sm font-semibold tracking-wide hover:border-accent hover:text-accent transition-colors font-display"
              >
                View Projects
              </button>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-muted border border-border w-fit"
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-black/30 backdrop-blur-sm px-8 py-6 text-center min-w-[130px]">
                <div className="font-display text-3xl font-bold text-accent mb-1">{s.value}</div>
                <div className="text-white/60 text-xs tracking-widest uppercase">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ scaleY: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-accent to-transparent origin-top"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ABOUT
      ══════════════════════════════════════════════════════ */}
      <section id="about" className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
            {/* Image block */}
            <motion.div {...fadeUp()} className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1735494033576-9c882e80504c?w=800&h=1000&fit=crop&auto=format"
                  alt="Metal fabrication precision workshop"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Gold accent block */}
              <div className="absolute -top-6 -left-6 w-28 h-28 bg-accent hidden lg:flex items-center justify-center">
                <div className="text-center text-accent-foreground">
                  <div className="font-display text-2xl font-bold">12+</div>
                  <div className="text-[10px] tracking-widest uppercase font-medium">Years</div>
                </div>
              </div>
              {/* Dark badge */}
              <div className="absolute -bottom-6 -right-6 bg-foreground text-background px-6 py-4 hidden lg:block">
                <div className="font-display text-xl font-bold text-accent">500+</div>
                <div className="text-white/70 text-[10px] tracking-widest uppercase mt-0.5">Projects</div>
              </div>
            </motion.div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <motion.div {...fadeUp()}>
                <SectionLabel>Who We Are</SectionLabel>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-[1.1] mb-6">
                  {"Tanzania's Premier"}
                  <br />
                  <span className="text-accent">Glass & Metal</span>
                  <br />
                  Specialists
                </h2>
              </motion.div>

              <motion.div {...fadeUp(0.1)}>
                <p className="text-muted-foreground leading-relaxed mb-5">
                  Based in Dar es Salaam, Perfect Metal Glass & Welding has spent over a decade
                  delivering precision craftsmanship to the most demanding residential and
                  commercial projects across Tanzania.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-10">
                  We source European-grade aluminium profiles and toughened tempered glass,
                  pairing them with rust-proof stainless hardware — ensuring every installation
                  stands the test of Tanzania's coastal climate for decades.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                  {[
                    "Tempered & laminated glass",
                    "European aluminium systems",
                    "Rust-proof stainless hardware",
                    "Custom metal fabrication",
                    "Residential & commercial",
                    "Full supply & installation",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-accent/15 flex items-center justify-center shrink-0 rounded-full">
                        <CheckCircle size={11} className="text-accent" />
                      </div>
                      <span className="text-sm text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollTo("Contact")}
                  className="bg-foreground text-background px-8 py-4 text-sm font-semibold tracking-wide hover:bg-accent hover:text-accent-foreground transition-colors font-display inline-flex items-center gap-2"
                >
                  Work With Us <ArrowRight size={15} />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SERVICES
      ══════════════════════════════════════════════════════ */}
      <section id="services" className="py-28 bg-card">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp()} className="text-center max-w-2xl mx-auto mb-16">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Comprehensive glass and metal solutions for residential and commercial projects
              across Tanzania, delivered with European precision and quality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeUp(i * 0.08)}
                  className="bg-background group overflow-hidden border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-400"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={svc.img}
                      alt={svc.alt}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-600"
                    />
                  </div>
                  <div className="p-7">
                    <div className="w-10 h-10 bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-300">
                      <Icon size={18} className="text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                      {svc.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {svc.desc}
                    </p>
                    <div className="mt-5 flex items-center gap-1 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Learn more</span>
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FEATURED PROJECTS
      ══════════════════════════════════════════════════════ */}
      <section id="projects" className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp()} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <SectionLabel>Our Work</SectionLabel>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                Featured Projects
              </h2>
            </div>
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed md:text-right">
              A selection of residential and commercial projects delivered across Dar es Salaam.
            </p>
          </motion.div>

          {/* Project tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {PROJECTS.map((p, i) => (
              <button
                key={i}
                onClick={() => setActiveProject(i)}
                className={`text-xs px-4 py-2 tracking-wide font-medium transition-colors ${
                  activeProject === i
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          {/* Active project display */}
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-0 border border-border overflow-hidden"
          >
            <div className="lg:col-span-3 aspect-[16/10] lg:aspect-auto overflow-hidden bg-muted">
              <img
                src={PROJECTS[activeProject].img}
                alt={PROJECTS[activeProject].alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-2 p-10 lg:p-12 flex flex-col justify-center bg-foreground text-background">
              <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-medium mb-4">
                {PROJECTS[activeProject].category}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-3 leading-tight">
                {PROJECTS[activeProject].title}
              </h3>
              <div className="flex items-center gap-2 text-white/50 text-sm mb-6">
                <MapPin size={13} />
                <span>{PROJECTS[activeProject].location}</span>
              </div>
              <p className="text-white/70 leading-relaxed text-sm">
                {PROJECTS[activeProject].desc}
              </p>
              <div className="mt-8 h-px w-12 bg-accent" />
            </div>
          </motion.div>

          {/* Project thumbnail strip */}
          <div className="mt-6 grid grid-cols-4 gap-3">
            {PROJECTS.map((p, i) => (
              <button
                key={i}
                onClick={() => setActiveProject(i)}
                className={`aspect-[4/3] overflow-hidden relative group ${
                  activeProject === i ? "ring-2 ring-accent" : "opacity-60 hover:opacity-100"
                } transition-all duration-300`}
              >
                <img
                  src={p.img}
                  alt={p.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          WHY CHOOSE US
      ══════════════════════════════════════════════════════ */}
      <section className="py-28 bg-background text-white">
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp()} className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase font-medium text-accent mb-4">
              <span className="w-6 h-px bg-accent" />
              Our Edge
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] mb-4">
              Why Choose Perfect Metal TZ
            </h2>
            <p className="text-white/90 leading-relaxed">
              We bring European-quality standards to every project on Tanzanian soil — with the local
              knowledge that makes delivery seamless.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeUp(i * 0.08)}
                  className="bg-card/90 p-8 group hover:bg-accent/10 transition-colors duration-300 border border-border"
                >
                  <div className="w-12 h-12 border border-border group-hover:border-accent-foreground/20 flex items-center justify-center mb-6 transition-colors">
                    <Icon size={20} className="text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white group-hover:text-accent-foreground mb-3 transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-white/70 group-hover:text-accent-foreground/75 text-sm leading-relaxed transition-colors">
                    {r.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════════════ */}
      <section className="py-28 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp()} className="text-center max-w-xl mx-auto mb-16">
            <SectionLabel>Client Feedback</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              What Our Clients Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.1)}
                className="bg-background p-8 border border-border hover:border-accent/30 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-accent fill-accent" />
                  ))}
                </div>
                {/* Gold quote mark */}
                <div className="font-display text-5xl font-bold text-accent/20 leading-none mb-2 -mt-2">"</div>
                <p className="text-foreground/80 leading-relaxed text-sm flex-1 mb-8 -mt-2">
                  {t.quote}
                </p>
                <div className="border-t border-border pt-6">
                  <div className="font-display font-semibold text-foreground">{t.name}</div>
                  <div className="text-muted-foreground text-xs mt-1 tracking-wide">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════════════════ */}
      <section id="contact" className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 xl:gap-24">
            {/* Info — 2 cols */}
            <div className="lg:col-span-2">
              <motion.div {...fadeUp()}>
                <SectionLabel>Get In Touch</SectionLabel>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-[1.1]">
                  Start Your
                  <br />
                  <span className="text-accent">Project</span> Today
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-10 text-sm">
                  Tell us about your project and we'll prepare a detailed, no-obligation quote.
                  We serve clients across Tanzania — residential and commercial alike.
                </p>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/255769393101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-3.5 font-semibold text-sm hover:bg-[#22c05e] transition-colors mb-8"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>

                <div className="space-y-5">
                  {[
                    { icon: Phone, label: "Phone", value: "+255 769 393 101" },
                    { icon: Mail, label: "Email", value: "perfectmetaltz@gmail.com" },
                    { icon: MapPin, label: "Location", value: "Dar es Salaam, Tanzania" },
                    { icon: Instagram, label: "Instagram", value: "@perfectmetal.tz", href: "https://www.instagram.com/perfectmetal.tz" },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 border border-border flex items-center justify-center shrink-0 group-hover:border-accent">
                        <Icon size={15} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground tracking-widest uppercase mb-0.5">{label}</p>
                        {href ? (
                          <a href={href} target="_blank" rel="noopener noreferrer" className="text-foreground text-sm hover:text-accent transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-foreground text-sm">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Form — 3 cols */}
            <motion.div {...fadeUp(0.12)} className="lg:col-span-3">
              {submitted ? (
                <div className="h-full min-h-[480px] flex items-center justify-center border border-accent/30 bg-card p-12 text-center">
                  <div>
                    <div className="w-16 h-16 bg-accent/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={28} className="text-accent" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                      Request Received!
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                      Thank you for reaching out. Our team will review your details and respond within one business day.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-xs text-accent tracking-widest uppercase font-medium hover:opacity-70 transition-opacity"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] text-muted-foreground tracking-widest uppercase mb-2 font-medium">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Amina Juma"
                        className="w-full bg-card border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-muted-foreground tracking-widest uppercase mb-2 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full bg-card border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-muted-foreground tracking-widest uppercase mb-2 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+255 XXX XXX XXX"
                      className="w-full bg-card border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-muted-foreground tracking-widest uppercase mb-2 font-medium">
                      Service Required *
                    </label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-card border border-border px-4 py-3.5 text-sm text-foreground focus:border-accent focus:outline-none transition-colors appearance-none"
                    >
                      <option value="">Select a service…</option>
                      <option>Structural Glass Design</option>
                      <option>European Aluminium Windows</option>
                      <option>Frameless Shower Cubicles</option>
                      <option>Glass Balustrades</option>
                      <option>Glass Doors</option>
                      <option>Custom Metal Fabrication</option>
                      <option>Multiple Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-muted-foreground tracking-widest uppercase mb-2 font-medium">
                      Project Description *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your project — size, location, timeline, and any specific requirements…"
                      className="w-full bg-card border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-foreground text-background py-4 text-sm tracking-widest uppercase font-semibold hover:bg-accent hover:text-accent-foreground transition-colors font-display flex items-center justify-center gap-2"
                  >
                    Send Request <ArrowRight size={15} />
                  </button>

                  <p className="text-[11px] text-muted-foreground text-center">
                    We'll respond within one business day. All enquiries are confidential.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════ */}
      <footer className="bg-foreground text-background">
        {/* Gold top stripe */}
        <div className="h-[3px] bg-accent" />

        <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <LogoMark compact />
              </div>
              <p className="text-background/70 text-sm leading-relaxed mb-6">
                {"Tanzania's premier specialist in structural glass, European aluminium windows, and precision metalwork."}
              </p>
              {/* Social */}
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: "https://www.instagram.com/perfectmetal.tz" },
                  { icon: Facebook, href: "#" },
                  { icon: Twitter, href: "#" },
                ].map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-border flex items-center justify-center text-background/70 hover:border-accent hover:text-accent transition-colors"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5 font-medium">Quick Links</h4>
              <ul className="space-y-2.5">
                {NAV.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollTo(item)}
                      className="text-sm text-background/70 hover:text-accent transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5 font-medium">Services</h4>
              <ul className="space-y-2.5">
                {[
                  "Structural Glass Design",
                  "Aluminium Windows",
                  "Frameless Shower Cubicles",
                  "Glass Balustrades",
                  "Glass Doors",
                  "Metal Fabrication",
                ].map((s) => (
                  <li key={s}>
                    <button
                      onClick={() => scrollTo("Services")}
                      className="text-sm text-background/70 hover:text-accent transition-colors text-left"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5 font-medium">Contact</h4>
              <div className="space-y-4">
                {[
                  { icon: Phone, value: "+255 XXX XXX XXX" },
                  { icon: Mail, value: "perfectmetaltz@gmail.com" },
                  { icon: MapPin, value: "Dar es Salaam, Tanzania" },
                ].map(({ icon: Icon, value }) => (
                  <div key={value} className="flex items-start gap-3">
                    <Icon size={13} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-background/70">{value}</span>
                  </div>
                ))}
                <a
                  href="https://wa.me/255769393101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366]/15 text-[#25D366] text-xs px-4 py-2 hover:bg-[#25D366] hover:text-white transition-colors mt-2"
                >
                  <MessageCircle size={12} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-background/70">
            <p>© 2025 Perfect Metal Glass & Welding. All rights reserved.</p>
            <p>Crafted with precision in Dar es Salaam, Tanzania.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
