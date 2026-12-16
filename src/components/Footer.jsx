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
              122, 2nd North Cross St,
              <br />
              Sri Kapaleeswarar Nagar, Neelankarai,
              <br />
              Chennai, Tamil Nadu 600115
            </p>

            <p>
              Phone: 9962080996
            </p>

            <p>
              WhatsApp: 9962090996
            </p>

            <p>
              info@mokshaayoga.com
            </p>

            <p className="pt-1 text-white/60">
              Instagram:{" "}
              <a
                href="https://www.instagram.com/mokshaa_yoga/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-75"
              >
                @mokshaa_yoga
              </a>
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