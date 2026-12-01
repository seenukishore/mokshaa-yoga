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
    "Workshops",
    "Events",
    "Special Experiences",
    "Beyond The Mat",
  ];
  const items = [...words, ...words, ...words, ...words, ...words];

  return (
    <div className="overflow-hidden border-y border-white/20 py-5">
      <div className="mk-ticker-track">
        {items.map((w, i) => (
          <span
            key={i}
            className="mx-8 flex items-center gap-8 font-mokshaa-serif text-2xl italic text-white/70 md:text-3xl"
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

const WHATSAPP_NUMBER = "919962090996";

function Events() {
  usePageMeta(
    "Events & Workshops — Mokshaa Yoga",
    "Discover upcoming events and workshops at Mokshaa Yoga in Neelankarai, Chennai."
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // Keyboard navigation to close modal on Escape
  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);

  const openModal = () => {
    setName("");
    setPhone("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const sendToWhatsApp = () => {
    if (!name.trim()) return;

    const message = `Hi, I'm ${name}. I'm here for an event enquiry at Mokshaa Yoga.${
      phone.trim() ? ` My phone number is ${phone}.` : ""
    }`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");

    closeModal();
  };

  return (
    <main className="relative min-h-screen bg-mokshaa-charcoal text-white overflow-hidden">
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

        /* Soft pulsing dot */
        .mk-pulse {
          animation: mkPulse 2.4s ease-in-out infinite;
        }
        @keyframes mkPulse {
          0%, 100% { box-shadow: 0 0 6px rgba(163, 230, 53, 0.4); opacity: 0.7; }
          50% { box-shadow: 0 0 16px rgba(163, 230, 53, 0.95); opacity: 1; }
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
          .mk-split-word, .mk-fade-up, .mk-slow-zoom, .mk-pulse,
          .mk-ticker-track, .mk-fade-in, .mk-modal-in {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .mk-reveal, .mk-stagger { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/events-bg.jpg"
          alt="Mokshaa Yoga Events Background"
          className="h-full w-full object-cover mk-slow-zoom"
        />
        <div className="absolute inset-0 bg-mokshaa-charcoal/85 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10">
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="px-8 py-20 md:px-12 lg:px-16">
          <p
            className="mk-fade-up mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-green"
            style={{ animationDelay: "100ms" }}
          >
            06 / Beyond The Mat
          </p>

          <h1 className="mb-6 max-w-3xl font-mokshaa-serif text-5xl leading-tight md:text-6xl text-white">
            <SplitText text="More than" delay={250} />
            <SplitText
              text="a class."
              delay={520}
              className="italic text-mokshaa-green"
            />
          </h1>

          <p
            className="mk-fade-up max-w-xl text-lg leading-8 text-white/80"
            style={{ animationDelay: "950ms" }}
          >
            Explore workshops, events and special experiences
            created to take your yoga practice beyond the mat.
          </p>
        </section>

        {/* =====================================================
            MOVING TEXT BAND (remove this line if not needed)
        ====================================================== */}
        <TextTicker />

        {/* =====================================================
            EVENTS
        ====================================================== */}
        <section className="px-8 pb-20 pt-16 md:px-12 lg:px-16">
          <Reveal>
            <div className="max-w-4xl border-t border-white/20">
              {/* EMPTY / UPCOMING EVENTS STATE */}
              <div className="py-12">
                <p
                  className="mk-stagger mb-3 text-xs uppercase tracking-[0.2em] text-mokshaa-green"
                  style={{ transitionDelay: "200ms" }}
                >
                  <span
                    aria-hidden="true"
                    className="mk-pulse mr-3 inline-block h-2 w-2 rounded-full bg-mokshaa-green align-middle"
                  />
                  Upcoming Events
                </p>

                <h2
                  className="mk-stagger mb-4 font-mokshaa-serif text-3xl md:text-4xl text-white"
                  style={{ transitionDelay: "320ms" }}
                >
                  Something special is
                  <span className="italic text-mokshaa-green"> on the way.</span>
                </h2>

                <p
                  className="mk-stagger max-w-lg text-sm leading-6 text-white/70"
                  style={{ transitionDelay: "440ms" }}
                >
                  Upcoming workshops and events will be announced here.
                  Get in touch with Mokshaa Yoga to enquire about
                  upcoming experiences.
                </p>

                <div
                  className="mk-stagger mt-8"
                  style={{ transitionDelay: "560ms" }}
                >
                  <Magnetic>
                    <button
                      type="button"
                      onClick={openModal}
                      className="inline-flex items-center rounded-full bg-mokshaa-green px-7 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      Enquire About Events →
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* =====================================================
          EVENT ENQUIRY MODAL
      ====================================================== */}
      {modalOpen && (
        <div
          className="mk-fade-in modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-mokshaa-charcoal/70 px-6 backdrop-blur-sm transition-opacity duration-300"
          onClick={closeModal}
        >
          <div
            className="mk-modal-in modal-content max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl bg-mokshaa-ivory p-7 text-mokshaa-charcoal shadow-xl transition-all duration-300 ease-out md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50">
                Event Enquiry
              </p>

              <h2 className="font-mokshaa-serif text-3xl">
                Join the next experience.
              </h2>

              <p className="mt-3 text-sm leading-6 text-mokshaa-charcoal/60">
                Share your details and continue the enquiry
                through WhatsApp.
              </p>
            </div>

            {/* NAME */}
            <label
              htmlFor="event-name"
              className="mb-2 block text-sm"
            >
              Name *
            </label>

            <input
              id="event-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              className="mb-5 w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-mokshaa-charcoal/50"
            />

            {/* PHONE */}
            <label
              htmlFor="event-phone"
              className="mb-2 block text-sm"
            >
              Phone
            </label>

            <input
              id="event-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Your phone number"
              className="mb-6 w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-mokshaa-charcoal/50"
            />

            {/* WHATSAPP */}
            <button
              type="button"
              onClick={sendToWhatsApp}
              disabled={!name.trim()}
              className="w-full rounded-full bg-mokshaa-green px-6 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue with WhatsApp →
            </button>

            {/* CANCEL */}
            <button
              type="button"
              onClick={closeModal}
              className="mt-4 rounded-full border border-mokshaa-charcoal/15 px-5 py-2 text-sm text-mokshaa-charcoal/70 transition-all duration-300 hover:border-mokshaa-charcoal/30 hover:bg-mokshaa-charcoal/5 w-full text-center"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Events;