import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

/* =====================================================
   ANIMATION HELPERS (all inside this file — just paste)
====================================================== */

// Scroll reveal: fade + slide-up when the element enters the screen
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
    "Traditional Hatha Yoga",
    "Therapeutic Yoga",
    "Pranayama",
    "Meditation",
    "Yoga Acharya",
    "E-RYT 500",
  ];
  const items = [...words, ...words, ...words, ...words];

  return (
    <div className="overflow-hidden border-y border-mokshaa-charcoal/10 py-5">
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
   DATA
====================================================== */

const instructors = [
  {
    name: "Maheswari Satheesh",
    role: "Yoga Acharya · Founder & Director",
    experience: "22+ years teaching experience",
    image: "/instructors/maheswari.jpg",
    photoAvailable: true,

    credentials: [
      "E-RYT 500 (Yoga Alliance, USA)",
      "YACEP — Continuing Education Provider",
      "TTC Yoga Siromani (2004)",
      "ATTC Yoga Acharya (2010)",
    ],

    focus: [
      "Traditional Hatha Yoga",
      "Therapeutic Yoga",
      "Pranayama & Meditation",
    ],

    bio:
      "With over two decades of experience in yoga, Maheswari brings a traditional and attentive approach to teaching. As the Founder & Director of Mokshaa Yoga, her practice focuses on helping students develop a deeper and more mindful relationship with yoga.",
  },

  {
    name: "Satheesh Santhanam",
    role: "Yoga Acharya · Co-Founder & Managing Director",
    experience: "20+ years teaching experience",
    image: "/instructors/satheesh.jpg",
    photoAvailable: true,

    credentials: [
      "E-RYT 500 (Yoga Alliance, USA)",
      "YACEP — Continuing Education Provider",
      "TTC Yoga Siromani (2008)",
      "ATTC Yoga Acharya (2010)",
      "Diploma in Yoga (2011) — Annamalai University",
    ],

    focus: [
      "Traditional Hatha Yoga",
      "Therapeutic Yoga",
      "Pranayama & Meditation",
    ],

    bio:
      "With over two decades of teaching experience, Satheesh brings a traditional approach to yoga with individual attention for students. As the Co-Founder & Managing Director of Mokshaa Yoga, he works with students through guided and personalised yoga practice.",
  },
];

/* =====================================================
   PAGE
====================================================== */

function Instructors() {
  usePageMeta(
    "Our Yoga Teachers — Mokshaa Yoga",
    "Meet the Yoga Acharyas at Mokshaa Yoga in Neelankarai, Chennai."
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

        /* Children inside a revealed block animate in one after another */
        .mk-stagger {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mk-reveal-in .mk-stagger { opacity: 1; transform: translateY(0); }

        /* Photo settles from a slight zoom when revealed */
        .mk-photo {
          transform: scale(1.18);
          transition: transform 1.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mk-reveal-in .mk-photo { transform: scale(1); }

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

        /* Text ticker */
        .mk-ticker-track {
          display: flex;
          width: max-content;
          animation: mkTicker 40s linear infinite;
        }
        .mk-ticker-track:hover { animation-play-state: paused; }
        @keyframes mkTicker {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        /* Respect "reduce motion" setting */
        @media (prefers-reduced-motion: reduce) {
          .mk-split-word, .mk-fade-up, .mk-ticker-track {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .mk-reveal, .mk-stagger, .mk-photo {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="max-w-3xl px-8 py-20 md:px-12 lg:px-16">
        <p
          className="mk-fade-up mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60"
          style={{ animationDelay: "100ms" }}
        >
          04 / Learn With
        </p>

        <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
          <SplitText text="Meet the people" delay={250} />
          <SplitText
            text="behind the practice."
            delay={620}
            className="italic"
          />
        </h1>

        <p
          className="mk-fade-up max-w-2xl text-lg leading-8 text-mokshaa-charcoal/70"
          style={{ animationDelay: "1150ms" }}
        >
          Learn from experienced yoga teachers who bring years of
          practice, teaching and individual attention to every student.
        </p>
      </section>

      {/* MOVING TEXT BAND (remove this line if not needed) */}
      <TextTicker />

      {/* INSTRUCTOR PROFILES */}
      <section className="space-y-24 px-8 pb-24 pt-20 md:px-12 lg:px-16">
        {instructors.map((instructor, index) => (
          <Reveal key={instructor.name} delay={index * 150}>
            <article
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                index % 2 === 1
                  ? "md:[&>*:first-child]:order-2"
                  : ""
              }`}
            >
              {/* PHOTO / PLACEHOLDER WITH IMAGE-FITTED OUTLINE */}
              <div className="mx-auto w-full max-w-xs aspect-[4/5] overflow-hidden rounded-2xl border border-mokshaa-charcoal/20 bg-mokshaa-charcoal/5 shadow-sm md:max-w-sm">
                {instructor.photoAvailable ? (
                  <div className="mk-photo h-full w-full">
                    <img
                      src={instructor.image}
                      alt={instructor.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="text-center">
                      <p className="font-mokshaa-serif text-2xl italic text-mokshaa-charcoal/40">
                        Mokshaa Yoga
                      </p>

                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/30">
                        Instructor Photo
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* CONTENT */}
              <div>
                <p
                  className="mk-stagger mb-4 text-xs text-mokshaa-charcoal/40"
                  style={{ transitionDelay: "250ms" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h2
                  className="mk-stagger mb-2 font-mokshaa-serif text-3xl md:text-4xl"
                  style={{ transitionDelay: "330ms" }}
                >
                  {instructor.name}
                </h2>

                <p
                  className="mk-stagger text-sm text-mokshaa-charcoal/60"
                  style={{ transitionDelay: "410ms" }}
                >
                  {instructor.role}
                </p>

                <p
                  className="mk-stagger mb-8 mt-1 text-sm text-mokshaa-charcoal/60"
                  style={{ transitionDelay: "480ms" }}
                >
                  {instructor.experience}
                </p>

                {/* BIO */}
                <p
                  className="mk-stagger mb-8 max-w-xl leading-7 text-mokshaa-charcoal/70"
                  style={{ transitionDelay: "560ms" }}
                >
                  {instructor.bio}
                </p>

                {/* SPECIAL FOCUS */}
                <div className="mb-8">
                  <p
                    className="mk-stagger mb-3 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50"
                    style={{ transitionDelay: "640ms" }}
                  >
                    Areas of Focus
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {instructor.focus.map((item, i) => (
                      <span
                        key={item}
                        className="mk-stagger rounded-full bg-mokshaa-green/30 px-3 py-1 text-xs text-mokshaa-charcoal"
                        style={{ transitionDelay: `${700 + i * 100}ms` }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CREDENTIALS */}
                <div>
                  <p
                    className="mk-stagger mb-3 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50"
                    style={{ transitionDelay: "900ms" }}
                  >
                    Credentials
                  </p>

                  <ul className="space-y-2 text-sm leading-6 text-mokshaa-charcoal/70">
                    {instructor.credentials.map((credential, i) => (
                      <li
                        key={credential}
                        className="mk-stagger"
                        style={{ transitionDelay: `${960 + i * 90}ms` }}
                      >
                        <span className="mr-2 text-mokshaa-charcoal/40">
                          —
                        </span>
                        {credential}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* CTA (Wrapped in Reveal) */}
      <Reveal>
        <section className="bg-mokshaa-green px-8 py-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
            Begin Your Practice
          </p>

          <h2 className="mx-auto mb-6 max-w-2xl font-mokshaa-serif text-4xl md:text-5xl">
            Curious about
            <span className="italic"> yoga?</span>
          </h2>

          <p className="mx-auto mb-8 max-w-md text-sm leading-6 text-mokshaa-charcoal/70">
            Get in touch with Mokshaa Yoga to enquire about
            classes and trial sessions.
          </p>

          <Magnetic>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-mokshaa-charcoal px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              Enquire About a Trial →
            </Link>
          </Magnetic>
        </section>
      </Reveal>
    </main>
  );
}

export default Instructors;