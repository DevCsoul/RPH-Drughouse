import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import Login from "../Pages/Login";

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

type AuthMode = "login" | "register";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: AuthMode }>(
    {
      open: false,
      mode: "login",
    },
  );
  const lastScrollY = useRef(0);
  const scrollTo = useSmoothScroll(72);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > lastScrollY.current) setMenuOpen(false);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const openAuth = (mode: AuthMode) => {
    setMenuOpen(false);
    setAuthModal({ open: true, mode });
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 w-screen overflow-x-hidden">
        {/* ── Main bar ── */}
        <div className="w-full box-border px-3 pt-3 max-w-7xl xl:mx-auto">
          <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 px-3 rounded-full bg-black/40 backdrop-blur-sm gap-2">
            {/* Col 1 — hamburger (mobile) | logo (desktop) */}
            <div className="flex items-center">
              <button
                className="xl:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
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

            {/* Col 2 — logo centered (mobile) | nav links (desktop) */}
            <div className="flex items-center justify-center overflow-hidden">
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
              <button
                onClick={() => openAuth("login")}
                className="bg-green-500 px-4 py-2 text-sm font-medium text-white rounded-full hover:bg-green-600 cursor-pointer transition-colors shrink-0"
              >
                Login
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile slide-down menu ── */}
        <div
          className={`xl:hidden w-full box-border overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen ? "max-h-150 opacity-100" : "max-h-0 opacity-0"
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
              {/* Auth buttons in mobile menu */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => openAuth("login")}
                  className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold py-3 rounded-xl transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => openAuth("register")}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-3 rounded-xl transition-colors"
                >
                  Register
                </button>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* ── Auth Modal (shared Login.tsx, wired to the real /login backend) ── */}
      {authModal.open && (
        <Login
          errors={{}}
          initialMode={authModal.mode}
          onClose={() => setAuthModal({ open: false, mode: "login" })}
        />
      )}
    </>
  );
}