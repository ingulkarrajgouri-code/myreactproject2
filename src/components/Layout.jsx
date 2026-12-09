import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Compass } from 'lucide-react';
export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={close}>
          <span>ATLAS</span>
        </Link>
        <button className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About us</NavLink>
          <NavLink to="/trips" onClick={close}>Our trips</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link to="/" className="brand footer-brand">
            <span>ATLAS TRAVEL STUDIO</span>
          </Link>
          <p>The world is closer than you think.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/about">Our story</Link>
          <Link to="/trips">Destinations</Link>
          <Link to="/contact">Plan a trip</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href="mailto:hello@atlasandaway.com">hello@atlasandaway.com</a>
          <span>Mon-Sat · 9:00 AM-6:00 PM</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; ATLAS Travel Studio</span>
      </div>
    </footer>
  );
}
export function PageShell({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}