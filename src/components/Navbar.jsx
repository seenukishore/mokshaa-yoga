import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Programs", path: "/programs" },
  { label: "Instructors", path: "/instructors" },
  { label: "Gallery", path: "/gallery" },
  { label: "Events", path: "/events" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`sticky top-0 z-50 bg-mokshaa-ivory px-6 py-4 transition-shadow duration-300 md:px-8 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Mokshaa Yoga Home"
        >
          <img
            src="/logo.png"
            alt="Mokshaa Yoga"
            className="h-12 w-12 md:h-14 md:w-14 object-contain"
          />

          <span className="hidden text-sm font-semibold tracking-wide text-mokshaa-charcoal sm:block">
            MOKSHAA YOGA
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-4 text-xs text-mokshaa-charcoal md:flex lg:gap-6 lg:text-sm">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative py-1 transition-opacity duration-300 hover:opacity-70 ${
                location.pathname === item.path ? "font-medium" : ""
              }`}
            >
              {item.label}

              <span
                className={`absolute -bottom-1 left-0 h-px bg-mokshaa-charcoal transition-all duration-300 ${
                  location.pathname === item.path
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <Link
          to="/contact"
          className="hidden rounded-full bg-mokshaa-green px-5 py-2 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:block"
        >
          Enquire
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-mokshaa-charcoal/15 transition-colors duration-300 hover:bg-mokshaa-charcoal/5 md:hidden"
        >
          <span className="relative flex h-4 w-5 flex-col justify-between">
            <span
              className={`h-px w-full bg-mokshaa-charcoal transition-transform duration-300 ${
                menuOpen
                  ? "translate-y-[7px] rotate-45"
                  : ""
              }`}
            />

            <span
              className={`h-px w-full bg-mokshaa-charcoal transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />

            <span
              className={`h-px w-full bg-mokshaa-charcoal transition-transform duration-300 ${
                menuOpen
                  ? "-translate-y-[7px] -rotate-45"
                  : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-mokshaa-charcoal/10 pt-4">
          <div className="flex flex-col">
            {navItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                className={`border-b border-mokshaa-charcoal/10 py-3 text-sm transition-all duration-300 ${
                  location.pathname === item.path
                    ? "font-medium"
                    : "text-mokshaa-charcoal/70"
                }`}
                style={{
                  transitionDelay: menuOpen ? `${index * 30}ms` : "0ms",
                }}
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/contact"
              className="mt-4 rounded-full bg-mokshaa-green px-5 py-3 text-center text-sm font-medium text-mokshaa-charcoal transition-transform duration-300 hover:scale-[1.01]"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;