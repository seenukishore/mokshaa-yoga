import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

/* =====================================================
   ANIMATION HELPERS (all inside this file — just paste)
====================================================== */

// Scroll reveal: fade + slide-up when the section enters the screen
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`mk-reveal ${shown ? "mk-reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Word-by-word masked slide-up text
function SplitText({ text, className = "", delay = 0, step = 90 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="mk-split-mask">
          <span
            className="mk-split-word"
            style={{ animationDelay: `${delay + i * step}ms` }}
          >
            {word}
          </span>
          {"\u00A0"}
        </span>
      ))}
    </span>
  );
}

// Numbers count up when they scroll into view ("20+" -> 0...20+). Text like "Chennai" stays as is.
function CountUp({ value, duration = 1600 }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!match || !el) return;
    const target = parseInt(match[1], 10);
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {n}
      {match[2]}
    </span>
  );
}

// Button follows the cursor slightly on hover
function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block transition-transform duration-300 ease-out"
    >
      {children}
    </span>
  );
}

// Moving text band (edit the words, or delete <TextTicker /> below if not needed)
function TextTicker() {
  const words = [
    "Love",
    "Compassion",
    "Self Realization",
    "Breath",
    "Movement",
    "Mindfulness",
  ];
  const items = [...words, ...words, ...words, ...words];

  return (
    <div className="overflow-hidden border-b border-mokshaa-charcoal/10 py-5">
      <div className="mk-ticker-track">
        {items.map((w, i) => (
          <span
            key={i}
            className="mx-8 flex items-center gap-8 font-mokshaa-serif text-2xl italic text-mokshaa-charcoal/70 md:text-3xl"
          >
            {w}
            <span className="text-mokshaa-green">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* =====================================================
   PAGE
====================================================== */

function About() {
  usePageMeta(
    "About Mokshaa Yoga — Neelankarai, Chennai",
    "Learn about Mokshaa Yoga in Neelankarai, Chennai, its approach to yoga and its experienced Yoga Acharyas."
  );

  return (
    <main className="bg-mokshaa-ivory">
      {/* All animation CSS (pure CSS, no libraries) */}
      <style>{`
        /* Scroll reveal */
        .mk-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .mk-reveal-in { opacity: 1; transform: translateY(0); }

        /* Hero word-by-word reveal */
        .mk-split-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: top;
          padding-bottom: 0.15em;
          margin-bottom: -0.15em;
        }
        .mk-split-word {
          display: inline-block;
          transform: translateY(115%);
          opacity: 0;
          animation: mkWordUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes mkWordUp { to { transform: translateY(0); opacity: 1; } }

        /* Fade-up on page load */
        .mk-fade-up {
          opacity: 0;
          animation: mkFadeUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes mkFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Background image slow cinematic zoom */
        .mk-slow-zoom {
          transform: scale(1.05);
          animation: mkSlowZoom 24s ease-in-out infinite alternate;
        }
        @keyframes mkSlowZoom { to { transform: scale(1.15); } }

        /* Philosophy dot soft pulse glow */
        .mk-pulse {
          animation: mkPulse 2.8s ease-in-out infinite;
        }
        @keyframes mkPulse {
          0%, 100% { box-shadow: 0 0 10px rgba(163, 230, 53, 0.45); }
          50% { box-shadow: 0 0 24px rgba(163, 230, 53, 0.9); }
        }

        /* Text ticker */
        .mk-ticker-track {
          display: flex;
          width: max-content;
          animation: mkTicker 40s linear infinite;
        }
        .mk-ticker-track:hover { animation-play-state: paused; }
        @keyframes mkTicker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* Respect "reduce motion" setting */
        @media (prefers-reduced-motion: reduce) {
          .mk-split-word, .mk-fade-up, .mk-slow-zoom, .mk-pulse, .mk-ticker-track {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .mk-reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="max-w-4xl px-8 py-20 md:px-12 lg:px-16">
        <p
          className="mk-fade-up mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60"
          style={{ animationDelay: "100ms" }}
        >
          02 / The Studio
        </p>

        <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
          <SplitText text="Discover the" delay={250} />
          <br />
          <SplitText
            text="Mokshaa journey."
            delay={600}
            className="italic"
          />
        </h1>

        <p
          className="mk-fade-up max-w-2xl text-lg leading-8 text-mokshaa-charcoal/70"
          style={{ animationDelay: "1100ms" }}
        >
          A welcoming space to explore yoga, movement, breath,
          mindfulness, and a deeper connection with yourself.
        </p>
      </section>

      {/* =====================================================
          HIGHLIGHTS (Staggered Reveal + Count Up)
      ====================================================== */}
      <section className="border-y border-mokshaa-charcoal/10 px-8 py-12 md:px-12 lg:px-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          {[
            { stat: "20+", label: "Years of teaching experience" },
            { stat: "2", label: "Yoga Acharyas" },
            { stat: "Chennai", label: "Neelankarai studio" },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 120}>
              <div className="transition-transform duration-500 hover:translate-y-[-2px]">
                <p className="mb-2 font-mokshaa-serif text-4xl text-mokshaa-charcoal">
                  <CountUp value={item.stat} />
                </p>
                <p className="text-xs leading-5 text-mokshaa-charcoal/60">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================================
          MOVING TEXT BAND (remove this line if not needed)
      ====================================================== */}
      <TextTicker />

      {/* =====================================================
          WHO WE ARE (Centered Story with Background Image)
      ====================================================== */}
      <Reveal>
        <section className="relative px-8 py-24 text-center md:px-12 lg:px-16 overflow-hidden">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/yoga-meditation.jpg"
              alt="Mokshaa Yoga Studio Background"
              className="h-full w-full object-cover mk-slow-zoom"
            />
            <div className="absolute inset-0 bg-mokshaa-charcoal/85 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-green">
              Who We Are
            </p>

            <h2 className="mb-8 font-mokshaa-serif text-4xl text-white md:text-5xl">
              More than a
              <span className="italic text-mokshaa-green"> practice.</span>
            </h2>

            <div className="space-y-6">
              <Reveal delay={100}>
                <p className="text-base leading-8 text-white/80 transition-colors duration-300 hover:text-white">
                  Mokshaa Yoga is a professionally established yoga and wellness centre 
                  based in Neelankarai, Chennai, dedicated to preserving, practising, and 
                  promoting the authentic principles of yoga. With a strong foundation in 
                  traditional yogic teachings, the centre aims to make yoga accessible and 
                  meaningful to people of all ages, abilities, and backgrounds.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p className="text-base leading-8 text-white/80 transition-colors duration-300 hover:text-white">
                  We believe that yoga is not merely a form of physical exercise, but a 
                  holistic discipline that integrates body, breath, mind, and awareness. 
                  Through regular classes, specialised wellness programmes, and teacher 
                  development, Mokshaa Yoga strives to create a supportive community 
                  contributing to a healthier, balanced, and more mindful way of life.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <p className="text-base leading-8 text-white/80 transition-colors duration-300 hover:text-white">
                  Guided by experienced Yoga Acharyas, the studio combines traditional 
                  yogic wisdom with a practical approach suited to contemporary lifestyles, 
                  ensuring safe, proper alignment and personalized attention for every student.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          PHILOSOPHY (With Pulse Glow Animation)
      ====================================================== */}
      <Reveal>
        <section className="bg-mokshaa-charcoal px-8 py-20 text-white md:px-12 lg:px-16">
          <p className="mb-10 text-center text-xs uppercase tracking-[0.25em] text-white/50">
            Our Philosophy
          </p>

          <div className="mx-auto grid max-w-4xl gap-12 text-center md:grid-cols-3">
            {[
              { title: "Love", desc: "A practice rooted in care, acceptance, and connection." },
              { title: "Compassion", desc: "Meeting yourself and others with patience and understanding." },
              { title: "Self Realization", desc: "Using practice as a path towards greater awareness and inner understanding." },
            ].map((phil, idx) => (
              <Reveal key={phil.title} delay={idx * 150}>
                <div className="group rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1">
                  <div
                    className="mk-pulse mx-auto mb-5 h-3 w-3 rounded-full bg-mokshaa-green shadow-[0_0_12px_rgba(163,230,53,0.6)] transition-transform duration-300 group-hover:scale-125"
                    style={{ animationDelay: `${idx * 400}ms` }}
                  />

                  <h3 className="mb-3 font-mokshaa-serif text-2xl">
                    {phil.title}
                  </h3>

                  <p className="text-sm leading-6 text-white/60">
                    {phil.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          OUR TEACHERS
      ====================================================== */}
      <section className="px-8 py-20 md:px-12 lg:px-16">
        <Reveal>
          <div className="mb-10">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
              The Teachers
            </p>

            <h2 className="font-mokshaa-serif text-4xl">
              Guided by
              <span className="italic"> experience.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Maheswari */}
          <Reveal delay={0}>
            <div className="rounded-2xl border border-mokshaa-charcoal/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="mb-3 text-xs uppercase tracking-wider text-mokshaa-charcoal/40">
                Founder & Director
              </p>

              <h3 className="font-mokshaa-serif text-2xl">
                Maheswari Satheesh
              </h3>

              <p className="mt-2 text-sm text-mokshaa-charcoal/60">
                E-RYT 500 · YACEP · Yoga Acharya
              </p>

              <p className="mt-5 text-sm leading-6 text-mokshaa-charcoal/70">
                Experienced yoga teacher with more than two decades
                of teaching experience.
              </p>
            </div>
          </Reveal>

          {/* Satheesh */}
          <Reveal delay={150}>
            <div className="nested-card rounded-2xl border border-mokshaa-charcoal/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="mb-3 text-xs uppercase tracking-wider text-mokshaa-charcoal/40">
                Co-Founder & Managing Director
              </p>

              <h3 className="font-mokshaa-serif text-2xl">
                Satheesh Santhanam
              </h3>

              <p className="mt-2 text-sm text-mokshaa-charcoal/60">
                E-RYT 500 · YACEP · Yoga Acharya
              </p>

              <p className="mt-5 text-sm leading-6 text-mokshaa-charcoal/70">
                Experienced yoga teacher with more than two decades
                of teaching experience.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <Link
            to="/instructors"
            className="mt-8 inline-block text-sm underline underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:opacity-60"
          >
            Meet our instructors →
          </Link>
        </Reveal>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <Reveal>
        <section className="bg-mokshaa-green px-8 py-20 text-center">
          <h2 className="mx-auto mb-6 max-w-2xl font-mokshaa-serif text-4xl md:text-5xl">
            Begin your
            <span className="italic"> journey.</span>
          </h2>

          <Magnetic>
            <Link
              to="/contact"
              className="inline-block rounded-full bg-mokshaa-charcoal px-8 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              Get in Touch
            </Link>
          </Magnetic>
        </section>
      </Reveal>
    </main>
  );
}

export default About;