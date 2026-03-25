import { useState, useEffect, useRef } from "react";
import { Menu, X, Mail, Lock, Eye, EyeOff, User, Phone } from "lucide-react";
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

type AuthMode = "login" | "register";

function AuthModal({
  onClose,
  initialMode = "login",
}: {
  onClose: () => void;
  initialMode?: AuthMode;
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Register fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Outer container: rounded + overflow-hidden so scrollbar stays inside */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button — fixed inside the card, not scrolling */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>

        {/* Scrollable inner content */}
        <div className="overflow-y-auto flex-1 p-8 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full">
          {/* Logo + Heading */}
          <div className="flex flex-col items-center mb-6">
            <img
              src="/images/nav-logo.png"
              alt="RPh Drughouse Logo"
              className="h-8 w-auto mb-4"
            />
            <h2 className="text-2xl font-black text-gray-900">
              {mode === "login" ? "Welcome back" : "Create account"}
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              {mode === "login"
                ? "Sign in to your account"
                : "Join RPh Drughouse today"}
            </p>
          </div>

          {/* ── LOGIN FORM ── */}
          {mode === "login" && (
            <div className="flex flex-col gap-4">
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot password */}
              <div className="text-right -mt-1">
                <a
                  href="#"
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot password?
                </a>
              </div>

              {/* Submit */}
              <button
                type="button"
                className="w-full bg-green-500 hover:bg-green-400 active:scale-[0.98] text-white font-bold py-3 rounded-xl transition-all text-sm shadow-lg shadow-green-900/20"
              >
                Sign In
              </button>

              <p className="text-center text-xs text-gray-400">
                Don't have an account?{" "}
                <button
                  onClick={() => setMode("register")}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Register
                </button>
              </p>
            </div>
          )}

          {/* ── REGISTER FORM ── */}
          {mode === "register" && (
            <div className="flex flex-col gap-4">
              {/* First & Last name */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    First Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Juan"
                      className="w-full pl-9 pr-3 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="dela Cruz"
                    className="w-full px-3 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+63 9XX XXX XXXX"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="button"
                className="w-full bg-green-500 hover:bg-green-400 active:scale-[0.98] text-white font-bold py-3 rounded-xl transition-all text-sm shadow-lg shadow-green-900/20 mt-1"
              >
                Create Account
              </button>

              <p className="text-center text-xs text-gray-400">
                Already have an account?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Sign In
                </button>
              </p>
            </div>
          )}
        </div>
        {/* end scrollable inner */}
      </div>
    </div>
  );
}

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

      {/* ── Auth Modal ── */}
      {authModal.open && (
        <AuthModal
          initialMode={authModal.mode}
          onClose={() => setAuthModal({ open: false, mode: "login" })}
        />
      )}
    </>
  );
}
