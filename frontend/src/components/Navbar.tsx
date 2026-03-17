import { useState, useEffect, useRef } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Branches', href: '#branches' },
  { label: 'Services', href: '#services' },
  { label: 'News & Updates', href: '#news' },
  { label: 'Health Tips', href: '#health-tips' },
  { label: 'Careers', href: '#careers' },
  { label: 'Franchise', href: '#franchise' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Privacy Policy', href: '#privacy' },
]

const baseLink = 'px-2.5 py-1.5 text-sm font-normal rounded transition-colors whitespace-nowrap'
const activeLink = baseLink + ' text-blue-400'
const inactiveLink = baseLink + ' text-gray-100 hover:text-blue-400'

const baseMobileLink = 'px-3 py-2.5 text-sm font-medium rounded transition-colors'
const activeMobileLink = baseMobileLink + ' text-blue-400'
const inactiveMobileLink = baseMobileLink + ' text-gray-100 hover:text-blue-400'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY < 80) {
        setVisible(true)
      } else if (currentScrollY > lastScrollY.current) {
        setVisible(false)
        setMenuOpen(false)
      } else {
        setVisible(true)
      }
      lastScrollY.current = currentScrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const headerClass = visible
    ? 'fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out translate-y-0 px-3'
    : 'fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out -translate-y-full px-3'

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 bg-black/20 backdrop-blur-sm rounded-full mt-3" style={{ background: 'rgba(0,0,0,0.4)' }}>

        <a href="#home" className="flex items-center gap-2 shrink-0">
          <img src="/images/nav-logo.png" alt="RPh Drughouse Logo" className="h-6 w-auto" />
        </a>

        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={active === link.label ? activeLink : inactiveLink}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="xl:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="xl:hidden mx-4 mt-1 bg-black/50 backdrop-blur-sm rounded-2xl shadow-lg">
          <nav className="flex flex-col py-2 px-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => { setActive(link.label); setMenuOpen(false) }}
                className={active === link.label ? activeMobileLink : inactiveMobileLink}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}