import { useEffect, useState } from "react";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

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
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/events-bg.jpg"
          alt="Mokshaa Yoga Events Background"
          className="h-full w-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-mokshaa-charcoal/85 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10">
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="px-8 py-20 md:px-12 lg:px-16">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-green">
            06 / Beyond The Mat
          </p>

          <h1 className="mb-6 max-w-3xl font-mokshaa-serif text-5xl leading-tight md:text-6xl text-white">
            More than
            <span className="italic text-mokshaa-green"> a class.</span>
          </h1>

          <p className="max-w-xl text-lg leading-8 text-white/80">
            Explore workshops, events and special experiences
            created to take your yoga practice beyond the mat.
          </p>
        </section>

        {/* =====================================================
            EVENTS
        ====================================================== */}
        <section className="px-8 pb-20 md:px-12 lg:px-16">
          <Reveal>
            <div className="max-w-4xl border-t border-white/20">
              {/* EMPTY / UPCOMING EVENTS STATE */}
              <div className="py-12">
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mokshaa-green">
                  Upcoming Events
                </p>

                <h2 className="mb-4 font-mokshaa-serif text-3xl md:text-4xl text-white">
                  Something special is
                  <span className="italic text-mokshaa-green"> on the way.</span>
                </h2>

                <p className="max-w-lg text-sm leading-6 text-white/70">
                  Upcoming workshops and events will be announced here.
                  Get in touch with Mokshaa Yoga to enquire about
                  upcoming experiences.
                </p>

                <button
                  type="button"
                  onClick={openModal}
                  className="mt-8 inline-flex items-center rounded-full bg-mokshaa-green px-7 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  Enquire About Events →
                </button>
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
          className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-mokshaa-charcoal/70 px-6 backdrop-blur-sm transition-opacity duration-300"
          onClick={closeModal}
        >
          <div
            className="modal-content max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl bg-mokshaa-ivory p-7 text-mokshaa-charcoal shadow-xl transition-all duration-300 ease-out animate-[modalIn_0.35s_ease-out] md:p-8"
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