import { useSmoothScroll } from "../hooks/useSmoothScroll";

export default function Footer() {
  const scrollTo = useSmoothScroll();
  const navlinkBtnClass =
    "text-gray-500 hover:text-blue-600 cursor-pointer transition-colors duration-200";

  return (
    <section
      id="footer"
      className="py-16 px-4 sm:px-8 lg:px-16 overflow-x-hidden"
    >
      <div
        data-aos="fade-up"
        className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between max-w-7xl mx-auto"
      >
        <div
          data-aos="fade-right"
          data-aos-delay="50"
          className="flex flex-col gap-2 shrink-0 w-48"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home");
            }}
            className="flex items-center gap-2"
          >
            <img
              src="/images/nav-logo.png"
              alt="RPh Drughouse Logo"
              className="h-10 w-auto"
            />
          </a>
          <ul className="mt-1 space-y-0.5">
            <li className="text-gray-500 text-sm">© 2026 RPh Drughouse.</li>
            <li className="text-gray-500 text-sm">All rights reserved.</li>
            <li className="text-gray-500 text-sm">Developed by NexDev.</li>
          </ul>

          <div className="flex items-center gap-3 mt-2">
            <a
              href="#"
              aria-label="Facebook"
              className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="TikTok"
              className="text-gray-400 hover:text-black transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-gray-400 hover:text-pink-500 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
          </div>
        </div>

        <div
          data-aos="fade-left"
          data-aos-delay="50"
          className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-4 sm:gap-x-12"
        >
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-sm">Company</p>
            <ul className="flex flex-col gap-1">
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#about")}
              >
                About
              </li>
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#branches")}
              >
                Branches
              </li>
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#contact")}
              >
                Contact
              </li>
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#terms")}
              >
                Terms
              </li>
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#privacy")}
              >
                Privacy
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-semibold text-sm">Resources</p>
            <ul className="flex flex-col gap-1">
              <li className={navlinkBtnClass} onClick={() => scrollTo("#news")}>
                News
              </li>
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#health-tips")}
              >
                Health Tips
              </li>
              <li className={navlinkBtnClass} onClick={() => scrollTo("#faqs")}>
                FAQs
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-semibold text-sm">Services</p>
            <ul className="flex flex-col gap-1">
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#services")}
              >
                Services
              </li>
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#testimonials")}
              >
                Testimonials
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-semibold text-sm">Partnership</p>
            <ul className="flex flex-col gap-1">
              <li
                className={navlinkBtnClass}
                onClick={() => scrollTo("#franchise")}
              >
                Franchise
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
