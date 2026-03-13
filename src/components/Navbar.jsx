import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Tools', href: '#tools' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#home" className="navbar-logo">
            <div className="logo-mark">
              <span>T</span>
            </div>
            <div className="logo-wordmark">
              <span className="logo-primary">TradeMinds</span>
              <span className="logo-secondary">Academy</span>
            </div>
          </a>

          <div className="navbar-center">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar-right">
            <a href="tel:+918122176424" className="navbar-cta-btn">
              Get In Touch <ArrowRight size={15} />
            </a>
            <button
              className={`navbar-hamburger ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}></div>

      {/* Mobile sidebar */}
      <aside className={`mobile-sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-header">
          <div className="logo-mark">
            <span>T</span>
          </div>
          <div className="logo-wordmark">
            <span className="logo-primary">TradeMinds</span>
            <span className="logo-secondary">Academy</span>
          </div>
        </div>
        <div className="mobile-nav-links">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={handleLinkClick}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="mobile-sidebar-footer">
          <a href="tel:+918122176424" className="btn-primary mobile-cta" onClick={handleLinkClick}>
            Get In Touch <ArrowRight size={16} />
          </a>
          <p className="mobile-phone">+91 81221 76424</p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
