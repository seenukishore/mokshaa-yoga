import { useEffect, useRef, useState } from "react";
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

// Moving text band (edit the words, or delete <TextTicker /> below if not needed)
function TextTicker() {
  const words = [
    "Group Class",
    "Online Class",
    "Personal 1:1",
    "Kids",
    "Seniors",
    "Corporate Yoga",
    "Yoga Therapy",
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

const programs = [
  {
    name: "100 Hrs Teacher Training Course",
    desc: "A teacher training programme for those looking to deepen their yoga practice and explore the path of teaching.",
    tag: "Featured",
    featured: true,
  },
  {
    name: "Group Class",
    desc: "Guided group yoga practice at Mokshaa Yoga.",
    tag: "Class",
  },
  {
    name: "Exclusive Ladies Class",
    desc: "A dedicated yoga offering for women.",
    tag: "Ladies",
  },
  {
    name: "Zoom Online Class",
    desc: "Live yoga practice available through Zoom.",
    tag: "Online",
  },
  {
    name: "Personal (1:1) Class",
    desc: "Individual yoga guidance with attention focused on your personal practice.",
    tag: "Personal",
  },
  {
    name: "Kids Class",
    desc: "Yoga practice designed for younger students.",
    tag: "Kids",
  },
  {
    name: "Senior Citizen Class",
    desc: "Yoga practice designed for senior students.",
    tag: "Seniors",
  },
  {
    name: "Corporate Yoga",
    desc: "Yoga sessions designed for organisations and teams.",
    tag: "Corporate",
  },
  {
    name: "Pregnant Ladies Class",
    desc: "A specialised yoga offering for expecting mothers.",
    tag: "Specialised",
  },
  {
    name: "Yoga Therapy",
    desc: "A specialised yoga offering based on individual needs.",
    tag: "Specialised",
  },
];

const WHATSAPP_NUMBER = "919962090996";

/* =====================================================
   PAGE
====================================================== */

function Programs() {
  usePageMeta(
    "Yoga Programs & Classes — Mokshaa Yoga",
    "Explore yoga programmes at Mokshaa Yoga, including group, personal, kids, senior citizen, corporate, specialised classes and the 100 Hrs Teacher Training Course."
  );

  const [modalProgram, setModalProgram] = useState(null);
  const [selectedTtcType, setSelectedTtcType] = useState("Foundation Teachers Training Course (100 Hrs)");
  const [name, setName] = useState("");
  const [timing, setTiming] = useState("Morning");
  const [level, setLevel] = useState("Beginner");

  useEffect(() => {
    if (!modalProgram) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalProgram]);

  const openModal = (program) => {
    setModalProgram(program);
    setSelectedTtcType("Foundation Teachers Training Course (100 Hrs)");
    setName("");
    setTiming("Morning");
    setLevel("Beginner");
  };

  const closeModal = () => {
    setModalProgram(null);
  };

  const sendToWhatsApp = () => {
    if (!name.trim()) return;

    const programTitle =
      modalProgram.name === "100 Hrs Teacher Training Course"
        ? selectedTtcType
        : modalProgram.name;

    const message =
      `Hi, I'm ${name}. I'm here for the program enquiry regarding ${programTitle}.` +
      `\nPreferred timing: ${timing}` +
      `\nExperience level: ${level}`;

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");

    closeModal();
  };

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

        /* Featured card: slow light sweep */
        .mk-sheen {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%);
          transform: translateX(-120%);
          animation: mkSheen 6s ease-in-out 1.5s infinite;
        }
        @keyframes mkSheen {
          0% { transform: translateX(-120%); }
          40%, 100% { transform: translateX(120%); }
        }

        /* Modal open animation */
        .mk-fade-in { animation: mkFadeIn 0.3s ease-out both; }
        @keyframes mkFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .mk-modal-in { animation: mkModalIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes mkModalIn {
          from { opacity: 0; transform: translateY(28px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Respect "reduce motion" setting */
        @media (prefers-reduced-motion: reduce) {
          .mk-split-word, .mk-fade-up, .mk-ticker-track, .mk-sheen, .mk-fade-in, .mk-modal-in {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .mk-sheen { display: none; }
          .mk-reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="max-w-3xl px-8 py-20 md:px-12 lg:px-16">
        <p
          className="mk-fade-up mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60"
          style={{ animationDelay: "100ms" }}
        >
          03 / Find Your Practice
        </p>

        <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
          <SplitText text="Find a practice that" delay={250} />
          <SplitText text="fits you." delay={700} className="italic" />
        </h1>

        <p
          className="mk-fade-up max-w-2xl text-lg leading-8 text-mokshaa-charcoal/70"
          style={{ animationDelay: "1100ms" }}
        >
          Explore the different yoga programmes available at
          Mokshaa Yoga. Trial classes are also available.
        </p>
      </section>

      {/* =====================================================
          MOVING TEXT BAND (remove this line if not needed)
      ====================================================== */}
      <TextTicker />

      {/* =====================================================
          PROGRAM CARDS
      ====================================================== */}
      <section className="grid gap-6 px-8 py-20 md:grid-cols-2 md:px-12 lg:grid-cols-3 lg:px-16">
        {programs.map((program, index) => (
          <Reveal
            key={program.name}
            delay={(index % 3) * 100}
            className={`h-full ${
              program.featured ? "md:col-span-2 lg:col-span-3" : ""
            }`}
          >
            <article
              className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                program.featured
                  ? "border-mokshaa-green bg-mokshaa-green/10 md:col-span-2 lg:col-span-3"
                  : "border-mokshaa-charcoal/10 bg-white hover:-translate-y-1 hover:shadow-lg"
              }`}
            >
              {program.featured && <span aria-hidden="true" className="mk-sheen" />}

              <div className="relative">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-xs text-mokshaa-charcoal/40">
                    {String(index + 1).padStart(2, "0")}
                  </p>

                  <span className="rounded-full bg-mokshaa-green/30 px-3 py-1 text-xs text-mokshaa-charcoal">
                    {program.tag}
                  </span>
                </div>

                <h2 className="mb-3 font-mokshaa-serif text-2xl">
                  {program.name}
                </h2>

                <p className="max-w-2xl text-sm leading-6 text-mokshaa-charcoal/70">
                  {program.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openModal(program)}
                className="relative mt-6 inline-flex items-center self-start text-sm font-medium text-mokshaa-charcoal transition-all duration-300 group-hover:translate-x-1"
              >
                Ask about this programme →
              </button>
            </article>
          </Reveal>
        ))}
      </section>

      {/* =====================================================
          DETAILS NOTE
      ====================================================== */}
      <Reveal>
        <section className="border-t border-mokshaa-charcoal/10 px-8 py-10 md:px-12 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="text-sm text-mokshaa-charcoal/60">
                Looking for timings, availability or pricing?
              </p>

              <p className="mt-1 text-sm text-mokshaa-charcoal/50">
                Contact Mokshaa Yoga for the latest programme details.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openModal({ name: "the full programme schedule" })
              }
              className="text-sm underline underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:opacity-60"
            >
              Ask for details →
            </button>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          ENQUIRY MODAL
      ====================================================== */}
      {modalProgram && (
        <div
          className="mk-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-mokshaa-charcoal/60 px-6 transition-opacity duration-300"
          onClick={closeModal}
        >
          <div
            className="mk-modal-in w-full max-w-md max-h-[85vh] overflow-y-auto rounded-2xl bg-mokshaa-ivory p-7 shadow-xl transition-all duration-300 ease-out md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50">
              Enquire About
            </p>

            <h2 className="mb-4 font-mokshaa-serif text-3xl">
              {modalProgram.name}
            </h2>

            {/* If Teacher Training Course, show the 2 specific options */}
            {modalProgram.name === "100 Hrs Teacher Training Course" && (
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium">
                  Select Course Type *
                </label>
                <div className="space-y-2">
                  {[
                    "Foundation Teachers Training Course (100 Hrs)",
                    "Advanced Teachers Training Course (100 Hrs)",
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedTtcType(type)}
                      className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-all ${
                        selectedTtcType === type
                          ? "border-mokshaa-green bg-mokshaa-green/20 font-medium text-mokshaa-charcoal"
                          : "border-mokshaa-charcoal/20 bg-white text-mokshaa-charcoal/80"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <label
              htmlFor="program-name"
              className="mb-2 block text-sm"
            >
              Name *
            </label>

            <input
              id="program-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              className="mb-5 w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none focus:border-mokshaa-charcoal"
            />

            <label
              htmlFor="program-timing"
              className="mb-2 block text-sm"
            >
              Preferred timing
            </label>

            <select
              id="program-timing"
              value={timing}
              onChange={(event) => setTiming(event.target.value)}
              className="mb-5 w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none focus:border-mokshaa-charcoal"
            >
              <option>Morning</option>
              <option>Evening</option>
            </select>

            <label
              htmlFor="program-level"
              className="mb-2 block text-sm"
            >
              Experience level
            </label>

            <select
              id="program-level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className="mb-6 w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none focus:border-mokshaa-charcoal"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Experienced</option>
            </select>

            <button
              type="button"
              onClick={sendToWhatsApp}
              disabled={!name.trim()}
              className="w-full rounded-full bg-mokshaa-green px-6 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue with WhatsApp →
            </button>

            <button
              type="button"
              onClick={closeModal}
              className="mt-4 w-full text-sm text-mokshaa-charcoal/50 transition-colors hover:text-mokshaa-charcoal"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Programs;