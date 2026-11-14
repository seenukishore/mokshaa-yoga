import { useState } from "react";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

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

      {/* =====================================================
          CONTACT + FORM
      ====================================================== */}
      <section className="grid gap-12 px-8 py-20 md:grid-cols-2 md:px-12 lg:px-16">

        {/* =====================================================
            LEFT
        ====================================================== */}
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
            07 / Get In Touch
          </p>

          <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
            Your next
            <span className="italic"> hour starts here.</span>
          </h1>

          <p className="mb-10 max-w-md text-lg leading-8 text-mokshaa-charcoal/70">
            Have a question about our classes, programmes or
            upcoming events? Get in touch with Mokshaa Yoga.
          </p>

          {/* CONTACT DETAILS */}
          <Reveal delay={100}>
            <div className="max-w-md space-y-5 text-sm text-mokshaa-charcoal/70">

              <div>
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

              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  Phone
                </p>

                <div className="space-y-1 transition-opacity duration-300 hover:opacity-60">
                  <p>9962090996</p>
                  <p>9962080996</p>
                </div>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  WhatsApp
                </p>

                <div className="space-y-1 transition-opacity duration-300 hover:opacity-60">
                  <p>9962090996</p>
                  <p>9962080996</p>
                </div>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.15em] text-mokshaa-charcoal/40">
                  Email
                </p>

                <p className="transition-opacity duration-300 hover:opacity-60">
                  sathmahe1982@gmail.com
                </p>
              </div>

              <div>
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
          <div className="rounded-2xl border border-mokshaa-charcoal/10 bg-white p-7 transition-shadow duration-500 hover:shadow-sm md:p-8">

            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50">
              Start A Conversation
            </p>

            <h2 className="mb-7 font-mokshaa-serif text-3xl">
              We are here to help.
            </h2>

            {/* NAME + PHONE */}
            <div className="mb-5 grid gap-4 sm:grid-cols-2">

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
            <div className="mb-5">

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
            <div className="mb-5">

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
            <div className="mb-5">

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

            <p className="mb-5 text-xs leading-5 text-mokshaa-charcoal/50">
              Your enquiry will open in WhatsApp so the Mokshaa Yoga
              team can respond directly.
            </p>

            {/* SEND */}
            <button
              type="button"
              onClick={sendToWhatsApp}
              disabled={!form.name.trim()}
              className="w-full rounded-full bg-mokshaa-green px-6 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send enquiry →
            </button>

          </div>
        </Reveal>

      </section>

      {/* =====================================================
          GOOGLE MAP
      ====================================================== */}
      <section className="border-t border-mokshaa-charcoal/10 bg-white">

        <div className="grid md:grid-cols-2">

          {/* MAP INTRO */}
          <Reveal>
            <div className="flex min-h-[420px] items-center px-8 py-16 md:px-12 lg:px-16">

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
                  className="inline-flex items-center gap-2 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:gap-3 hover:opacity-60"
                >
                  Open in Google Maps
                  <span aria-hidden="true">↗</span>
                </a>

              </div>

            </div>
          </Reveal>

          {/* ACTUAL GOOGLE MAP */}
          <Reveal delay={150}>
            <div className="relative min-h-[420px] overflow-hidden md:min-h-[520px]">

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