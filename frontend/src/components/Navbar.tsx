import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Branches", href: "#branches" },
  { label: "Services", href: "#services" },
  { label: "News & Updates", href: "#news" },
  { label: "Health Tips", href: "#health-tips" },
  { label: "Franchise", href: "#franchise" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact Us", href: "#contact" },
  { label: "Privacy Policy", href: "#privacy" },
];

function linkClass(active: boolean, mobile = false) {
  if (mobile) {
    return `block px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
      active
        ? "text-blue-400 bg-white/10"
        : "text-gray-100 hover:text-blue-400 hover:bg-white/10"
    }`;
  }
  return `px-2.5 py-1.5 text-sm font-normal rounded transition-colors whitespace-nowrap ${
    active ? "text-blue-400" : "text-gray-100 hover:text-blue-400"
  }`;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const scrollTo = useSmoothScroll(72);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y < 80 || y < lastScrollY.current);
      if (y > lastScrollY.current) setMenuOpen(false);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    href: string,
  ) => {
    e.preventDefault();
    setActive(label);
    scrollTo(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-screen overflow-x-hidden transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* ── Main bar ── */}
      <div className="w-full box-border px-3 pt-3 max-w-7xl xl:mx-auto">
        {/*
          3-column grid:
            col 1 (left)   — hamburger on mobile, logo on desktop
            col 2 (center) — logo on mobile, nav links on desktop
            col 3 (right)  — Login button always
        */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 px-3 rounded-full bg-black/40 backdrop-blur-sm gap-2">
          {/* Col 1 — hamburger (mobile/tablet) | logo (desktop) */}
          <div className="flex items-center">
            {/* Hamburger — hidden on xl */}
            <button
              className="xl:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo on desktop (left-aligned) */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "Home", "#home")}
              className="hidden xl:flex items-center gap-2 shrink-0"
            >
              <img
                src="/images/nav-logo.png"
                alt="RPh Drughouse Logo"
                className="h-6 w-auto"
              />
            </a>
          </div>

          {/* Col 2 — logo centered on mobile | nav links centered on desktop */}
          <div className="flex items-center justify-center overflow-hidden">
            {/* Logo on mobile/tablet (centered) */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "Home", "#home")}
              className="xl:hidden flex items-center gap-2 shrink-0"
            >
              <img
                src="/images/nav-logo.png"
                alt="RPh Drughouse Logo"
                className="h-6 w-auto"
              />
            </a>

            {/* Nav links on desktop */}
            <nav className="hidden xl:flex items-center gap-1">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleNavClick(e, label, href)}
                  className={linkClass(active === label)}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3 — Login always on the right */}
          <div className="flex items-center justify-end">
            <button className="bg-green-500 px-4 py-2 text-sm font-medium text-white rounded-full hover:bg-green-600 cursor-pointer transition-colors shrink-0">
              Login
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile / Tablet slide-down menu ── */}
      <div
        className={`xl:hidden w-full box-border overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-3 mt-1 bg-black/60 backdrop-blur-md rounded-2xl shadow-lg">
          <nav className="flex flex-col p-3 gap-0.5">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, label, href)}
                className={linkClass(active === label, true)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
