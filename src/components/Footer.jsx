import { Link } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/instructors", label: "Instructors" },
  { to: "/gallery", label: "Gallery" },
  { to: "/events", label: "Events" },
  { to: "/contact", label: "Contact" },
];

function Footer() {
  return (
    <footer className="bg-mokshaa-charcoal px-8 py-16 text-white">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h3 className="mb-2 font-mokshaa-serif text-xl">
            Mokshaa Yoga
          </h3>

          <p className="text-sm italic text-white/60">
            Elevate your Inner world
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-white/40">
            Quick Links
          </p>

          <div className="flex flex-col gap-2 text-sm text-white/80">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-opacity duration-300 hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-white/40">
            Contact
          </p>

          <div className="space-y-3 text-sm text-white/80">
            <p>
              122, Sri Kapaleeswarar Nagar North,
              <br />
              2nd Cross Street, Neelankarai,
              <br />
              Chennai – 600115,
              <br />
              Tamil Nadu, India
            </p>

            <p>
              Phone: 9962080996
            </p>

            <p>
              WhatsApp: 9962090996
            </p>

            <p>
              sathmahe1982@gmail.com
            </p>

            {/* Social handle supplied by client form.
                Keep as text until exact profile URL is confirmed. */}
            <p className="pt-1 text-white/60">
              Instagram: mokshaayoga
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mx-auto mt-12 flex max-w-5xl flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
        <p>© 2026 Mokshaa Yoga. All rights reserved.</p>

        <p>Neelankarai, Chennai</p>
      </div>
    </footer>
  );
}

export default Footer;