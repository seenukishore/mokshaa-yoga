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

/* =====================================================
   PAGE
====================================================== */

const WHATSAPP_NUMBER = "919962090996";

function Contact() {
  usePageMeta(
    "Contact Us — Mokshaa Yoga, Neelankarai",
    "Get in touch with Mokshaa Yoga in Neelankarai, Chennai for programme, class and event enquiries."
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    lookingFor: "General enquiry",
    message: "",
  });

  const update = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const sendToWhatsApp = () => {
    if (!form.name.trim()) return;

    const message =
      `Hi, I'm ${form.name}. I'm here for a general enquiry.` +
      `\nPhone: ${form.phone || "-"}` +
      `\nEmail: ${form.email || "-"}` +
      `\nI'm looking for: ${form.lookingFor}` +
      `${form.message ? `\nMessage: ${form.message}` : ""}`;

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  const mapQuery =
    "122, Sri Kapaleeswarar Nagar North, 2nd Cross Street, Neelankarai, Chennai 600115, Tamil Nadu, India";

  const googleMapsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      mapQuery
    )}`;

  const googleMapsEmbedUrl =
    `https://www.google.com/maps?q=${encodeURIComponent(
      mapQuery
    )}&output=embed`;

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

        /* Respect "reduce motion" setting */
        @media (prefers-reduced-motion: reduce) {
          .mk-split-word, .mk-fade-up {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .mk-reveal, .mk-stagger { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* =====================================================
          CONTACT + FORM
      ====================================================== */}
      <section className="grid gap-12 px-8 py-20 md:grid-cols-2 md:px-12 lg:px-16">

        {/* =====================================================
            LEFT
        ====================================================== */}
        <div>
          <p
            className="mk-fade-up mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60"
            style={{ animationDelay: "100ms" }}
          >
            07 / Get In Touch
          </p>

          <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
            <SplitText text="Your next" delay={250} />
            <SplitText
              text="hour starts here."
              delay={520}
              className="italic"
            />
          </h1>

          <p
            className="mk-fade-up mb-10 max-w-md text-lg leading-8 text-mokshaa-charcoal/70"
            style={{ animationDelay: "1000ms" }}
          >
            Have a question about our classes, programmes or
            upcoming events? Get in touch with Mokshaa Yoga.
          </p>

          {/* CONTACT DETAILS */}
          <Reveal delay={100}>
            <div className="max-w-md space-y-5 text-sm text-mokshaa-charcoal/70">

              <div className="mk-stagger" style={{ transitionDelay: "250ms" }}>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  Studio
                </p>

                <p className="transition-opacity duration-300 hover:opacity-60">
                  122, Sri Kapaleeswarar Nagar North,
                  2nd Cross Street, Neelankarai,
                  Chennai – 600115,
                  Tamil Nadu, India
                </p>
              </div>

              <div className="mk-stagger" style={{ transitionDelay: "350ms" }}>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  Phone
                </p>

                <div className="space-y-1 transition-opacity duration-300 hover:opacity-60">
                  <p>9962090996</p>
                  <p>9962080996</p>
                </div>
              </div>

              <div className="mk-stagger" style={{ transitionDelay: "450ms" }}>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  WhatsApp
                </p>

                <div className="space-y-1 transition-opacity duration-300 hover:opacity-60">
                  <p>9962090996</p>
                  <p>9962080996</p>
                </div>
              </div>

              <div className="mk-stagger" style={{ transitionDelay: "550ms" }}>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  Email
                </p>

                <p className="transition-opacity duration-300 hover:opacity-60">
                  sathmahe1982@gmail.com
                </p>
              </div>

              <div className="mk-stagger" style={{ transitionDelay: "650ms" }}>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  Studio Hours
                </p>

                <p className="transition-opacity duration-300 hover:opacity-60">
                  Morning: 6:00 AM – 1:30 PM
                  <br />
                  Afternoon / Evening: From 3:30 PM
                </p>
              </div>

            </div>
          </Reveal>
        </div>

        {/* =====================================================
            FORM
        ====================================================== */}
        <Reveal delay={150}>
          <div className="rounded-2xl border border-mokshaa-charcoal/10 bg-white p-7 transition-shadow duration-500 hover:shadow-lg md:p-8">

            <p
              className="mk-stagger mb-2 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50"
              style={{ transitionDelay: "300ms" }}
            >
              Start A Conversation
            </p>

            <h2
              className="mk-stagger mb-7 font-mokshaa-serif text-3xl"
              style={{ transitionDelay: "380ms" }}
            >
              We are here to help.
            </h2>

            {/* NAME + PHONE */}
            <div
              className="mk-stagger mb-5 grid gap-4 sm:grid-cols-2"
              style={{ transitionDelay: "460ms" }}
            >

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm"
                >
                  Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-mokshaa-charcoal/50"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm"
                >
                  Phone
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="Your number"
                  className="w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-mokshaa-charcoal/50"
                />
              </div>

            </div>

            {/* EMAIL */}
            <div
              className="mk-stagger mb-5"
              style={{ transitionDelay: "550ms" }}
            >

              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm"
              >
                Email
              </label>

              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-mokshaa-charcoal/50"
              />

            </div>

            {/* LOOKING FOR */}
            <div
              className="mk-stagger mb-5"
              style={{ transitionDelay: "640ms" }}
            >

              <label
                htmlFor="contact-looking-for"
                className="mb-2 block text-sm"
              >
                I'm looking for
              </label>

              <select
                id="contact-looking-for"
                value={form.lookingFor}
                onChange={update("lookingFor")}
                className="w-full rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-mokshaa-charcoal/50"
              >
                <option>General enquiry</option>
                <option>Trial class</option>
                <option>Program details</option>
                <option>Event details</option>
                <option>Corporate yoga</option>
                <option>100 Hrs Teacher Training Course</option>
              </select>

            </div>

            {/* MESSAGE */}
            <div
              className="mk-stagger mb-5"
              style={{ transitionDelay: "730ms" }}
            >

              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                value={form.message}
                onChange={update("message")}
                rows={4}
                placeholder="Tell us how we can help."
                className="w-full resize-none rounded-lg border border-mokshaa-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition-colors duration-300 focus:border-mokshaa-charcoal/50"
              />

            </div>

            <p
              className="mk-stagger mb-5 text-xs leading-5 text-mokshaa-charcoal/50"
              style={{ transitionDelay: "820ms" }}
            >
              Your enquiry will open in WhatsApp so the Mokshaa Yoga
              team can respond directly.
            </p>

            {/* SEND */}
            <div className="mk-stagger" style={{ transitionDelay: "900ms" }}>
              <button
                type="button"
                onClick={sendToWhatsApp}
                disabled={!form.name.trim()}
                className="w-full rounded-full bg-mokshaa-green px-6 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send enquiry →
              </button>
            </div>

          </div>
        </Reveal>

      </section>

      {/* =====================================================
          GOOGLE MAP
      ====================================================== */}
      <section className="border-t border-mokshaa-charcoal/10 bg-white">

        <div className="grid md:grid-cols-2">

          {/* MAP INTRO */}
          <Reveal className="h-full">
            <div className="flex h-full min-h-[420px] items-center px-8 py-16 md:px-12 lg:px-16">

              <div className="max-w-md">

                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
                  A Real Place To Land
                </p>

                <h2 className="mb-8 font-mokshaa-serif text-5xl leading-[1.05] md:text-6xl">
                  Find us by
                  <span className="block italic">
                    the sea breeze.
                  </span>
                </h2>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:gap-3 hover:opacity-60"
                >
                  Open in Google Maps
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>

              </div>

            </div>
          </Reveal>

          {/* ACTUAL GOOGLE MAP */}
          <Reveal delay={150} className="h-full">
            <div className="relative h-full min-h-[420px] overflow-hidden md:min-h-[520px]">

              <iframe
                title="Mokshaa Yoga location on Google Maps"
                src={googleMapsEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>
          </Reveal>

        </div>

      </section>

    </main>
  );
}

export default Contact;