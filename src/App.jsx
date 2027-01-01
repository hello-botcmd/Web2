
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe2,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  Layers3,
  Clock3,
  Users,
  Sparkles,
} from "lucide-react";
import Lenis from "lenis";
import "./index.css";

const COMMUNITY_URL = ""; // Add your actual Telegram community link

const bots = [
  {
    number: "01",
    name: "VLR Escrow",
    handle: "@vlrescrowbot",
    url: "https://t.me/vlrescrowbot",
    category: "DEAL PROTECTION",
    description:
      "A structured escrow experience for digital deals. Coordinate buyers and sellers with support for INR, crypto and TON transactions.",
    features: ["INR deals", "Crypto & TON", "Buyer / seller workflow"],
  },
  {
    number: "02",
    name: "VLR OTP",
    handle: "@vlrotpbot",
    url: "https://t.me/vlrotpbot",
    category: "VERIFICATION SERVICES",
    description:
      "Account and OTP services for legitimate verification workflows and authorised account use.",
    features: ["OTP services", "Account services", "Telegram integration"],
  },
  {
    number: "03",
    name: "VLR Convert",
    handle: "@vlrconvbot",
    url: "https://t.me/vlrconvbot",
    category: "CURRENCY CONVERSION",
    description:
      "Currency conversion directly inside Telegram. Send a conversion request and let the bot identify what you mean.",
    features: ["Automatic detection", "Group support", "Crypto conversions"],
  },
  {
    number: "04",
    name: "VLR Session",
    handle: "@vlrsessionbot",
    url: "https://t.me/vlrsessionbot",
    category: "SESSION MANAGEMENT",
    description:
      "A toolkit for managing your own authorised Telegram sessions and account data.",
    features: ["Session archives", "Account information", "Session organisation"],
  },
  {
    number: "05",
    name: "VLR Vote",
    handle: "@vlrvotebot",
    url: "https://t.me/vlrvotebot",
    category: "GIVEAWAY SYSTEM",
    description:
      "Create giveaway voting posts, manage giveaways and organise winner selection.",
    features: ["New giveaways", "Giveaway management", "Winner selection"],
  },
  {
    number: "06",
    name: "VLR Help",
    handle: "@vlrhelpbot",
    url: "https://t.me/vlrhelpbot",
    category: "COMMUNITY SUPPORT",
    description:
      "A direct support channel for questions, assistance and communication with the VLR team.",
    features: ["Support tickets", "Admin assistance", "Community help"],
  },
  {
    number: "07",
    name: "VLR Ads",
    handle: "@vlradsbot",
    url: "https://t.me/vlradsbot",
    category: "AD MANAGEMENT",
    description:
      "Manage authorised advertising accounts and campaigns with scheduling and campaign controls.",
    features: ["Campaign management", "Scheduling", "Account management"],
  },
];

const faqs = [
  {
    q: "What is VLR NETWORK?",
    a: "VLR NETWORK is a Telegram-focused digital community bringing together specialised bots, services and community support.",
  },
  {
    q: "How do I use the VLR bots?",
    a: "Choose a service from the services section and open its official Telegram bot. Each bot has its own features and instructions.",
  },
  {
    q: "Where can I get support?",
    a: "Open VLR Help on Telegram to reach the support workflow.",
  },
  {
    q: "Are session files safe to share?",
    a: "Session files and authentication keys are highly sensitive. Only manage accounts you own or are authorised to manage, and never share credentials with untrusted parties.",
  },
];

function OrbitalMark() {
  return (
    <div className="orbital-mark" aria-label="VLR logo">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="orbital-core">
        <span>VLR</span>
      </div>
      <div className="orbit-point point-one" />
      <div className="orbit-point point-two" />
    </div>
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeBot = bots[selected];

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  const joinUrl = COMMUNITY_URL || "https://t.me/vlrhelpbot";

  const navLinks = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Community", "#community"],
    ["Premium", "#premium"],
  ];

  return (
    <main>
      {/* NAVIGATION */}
      <header className="site-nav">
        <a href="#home" className="brand">
          <span className="brand-symbol">V</span>
          <span>VLR<span className="brand-light"> NETWORK</span></span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href={joinUrl} target="_blank" rel="noreferrer">
          Enter community <ArrowUpRight size={15} />
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* FULL BLEED HERO */}
      <section className="hero" id="home">
        <div className="hero-noise" />
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />

        <div className="hero-topline">
          <span>INDEPENDENT DIGITAL NETWORK</span>
          <span className="hero-location">
            <span className="live-dot" /> BUILT AROUND TELEGRAM
          </span>
        </div>

        <div className="hero-content">
          <div className="hero-title-wrap">
            <motion.div
              className="hero-kicker"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="kicker-line" />
              BEYOND THE ORDINARY
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 55 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              NOT JUST
              <br />
              ANOTHER
              <br />
              <span className="hero-outline">NETWORK.</span>
            </motion.h1>
          </div>

          <motion.div
            className="hero-emblem"
            initial={{ opacity: 0, scale: 0.75, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, delay: 0.35 }}
          >
            <OrbitalMark />
          </motion.div>

          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <p>
              Seven specialised services.
              <br />
              One connected digital community.
            </p>

            <a href="#services" className="hero-discover">
              <span>DISCOVER VLR</span>
              <span className="discover-icon"><ArrowDownIcon /></span>
            </a>

            <span className="hero-index">EST. VLR NETWORK</span>
          </motion.div>
        </div>

        <div className="hero-vertical">VLR — DIGITAL ECOSYSTEM</div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="about">
        <Reveal>
          <div className="section-eyebrow">01 / THE NETWORK</div>
          <div className="intro-layout">
            <h2>
              A DIFFERENT
              <br />
              KIND OF <span>CONNECTION.</span>
            </h2>
            <div className="intro-copy">
              <p>
                VLR brings digital tools, Telegram services and people
                together in one evolving ecosystem.
              </p>
              <p className="muted">
                Built around utility. Connected through community.
                Designed to make everyday digital interactions simpler.
              </p>
              <a href="#community" className="text-link">
                GET TO KNOW VLR <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
        <div className="intro-bottom-line">
          <span>TOOLS THAT CONNECT</span>
          <span>PEOPLE THAT BUILD</span>
          <span>ONE NETWORK — VLR</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="services-heading">
          <Reveal>
            <div className="section-eyebrow">02 / THE ECOSYSTEM</div>
            <h2>
              SEVEN TOOLS.
              <br />
              <span>ONE DIRECTION.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="services-intro">
              Purpose-built Telegram utilities, each with its own role
              inside the VLR ecosystem.
            </p>
          </Reveal>
        </div>

        <div className="service-explorer">
          <div className="service-list">
            {bots.map((bot, index) => (
              <button
                key={bot.name}
                className={`service-item ${selected === index ? "active" : ""}`}
                onClick={() => setSelected(index)}
              >
                <span className="service-number">{bot.number}</span>
                <span className="service-name">{bot.name}</span>
                <span className="service-arrow"><ArrowUpRight size={19} /></span>
              </button>
            ))}
          </div>

          <div className="service-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBot.name}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="detail-top">
                  <span>{activeBot.category}</span>
                  <span>{activeBot.number} / 07</span>
                </div>

                <div className="detail-title">{activeBot.name}</div>
                <div className="detail-handle">{activeBot.handle}</div>
                <p className="detail-description">{activeBot.description}</p>

                <div className="detail-features">
                  {activeBot.features.map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>

                <a
                  className="detail-button"
                  href={activeBot.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  OPEN TELEGRAM BOT <ArrowUpRight size={17} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="community-section" id="community">
        <div className="community-background">
          <div className="community-ring ring-a" />
          <div className="community-ring ring-b" />
        </div>

        <Reveal>
          <div className="section-eyebrow">03 / THE PEOPLE</div>
          <div className="community-content">
            <span className="community-overline">MORE THAN JUST SERVICES</span>
            <h2>
              THE NETWORK
              <br />
              IS <span>THE PEOPLE.</span>
            </h2>
            <p>
              Connect with the VLR community. Explore services, get support
              and become part of what comes next.
            </p>
            <a
              className="community-button"
              href={joinUrl}
              target="_blank"
              rel="noreferrer"
            >
              JOIN VLR COMMUNITY <ArrowUpRight size={18} />
            </a>
            {!COMMUNITY_URL && (
              <small className="community-note">
                Community link not configured yet — this currently opens VLR Help.
              </small>
            )}
          </div>
        </Reveal>
      </section>

      {/* PREMIUM */}
      <section className="premium-section" id="premium">
        <Reveal>
          <div className="section-eyebrow">04 / ACCESS</div>
          <div className="premium-layout">
            <div>
              <span className="premium-label"><Sparkles size={15} /> VLR PREMIUM</span>
              <h2>
                STEP INTO
                <br />
                <span>MORE.</span>
              </h2>
            </div>
            <div className="premium-copy">
              <p>
                An elevated VLR experience. Premium membership information
                and access details will be announced through official
                community channels.
              </p>
              <a
                href="https://t.me/vlrhelpbot"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                ASK ABOUT PREMIUM <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <Reveal>
          <div className="section-eyebrow">05 / QUESTIONS</div>
          <div className="faq-layout">
            <h2>
              GOOD TO
              <br />
              <span>KNOW.</span>
            </h2>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={faq.q}>
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={openFaq === index ? "faq-chevron rotated" : "faq-chevron"}
                      size={19}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">VLR<span>.</span></div>
            <p>ONE NETWORK. MULTIPLE POSSIBILITIES.</p>
          </div>

          <div className="footer-links">
            <span>EXPLORE</span>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#community">Community</a>
            <a href="#premium">Premium</a>
          </div>

          <div className="footer-links">
            <span>CONNECT</span>
            <a href="https://t.me/vlrhelpbot" target="_blank" rel="noreferrer">VLR Help</a>
            <a href="https://t.me/vlrescrowbot" target="_blank" rel="noreferrer">VLR Escrow</a>
            <a href="https://t.me/vlrvotebot" target="_blank" rel="noreferrer">VLR Vote</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VLR NETWORK</span>
          <span>BUILT TO CONNECT.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowRight size={17} className="arrow-down-icon" />;
}
