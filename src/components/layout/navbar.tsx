import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icons } from "../../lib/icons";
import { cn } from "../../lib/utils";

/**
 * Shared Navbar component.
 * @param {"home" | "default"} variant — "home" for glassmorphic scroll-aware hero nav
 */
export default function Navbar({ variant = "default" }) {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (variant !== "home") return;
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const mobileMenu = (
    <div className={cn("mob-panel", menuOpen && "open")}>
      <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
      <Link to="/search" onClick={() => setMenuOpen(false)}>Packages</Link>
      <Link to="/compare" onClick={() => setMenuOpen(false)}>Compare</Link>
      <a onClick={() => setMenuOpen(false)}>About Us</a>
      <div className="mob-panel-btns">
        <button className="btn-s btn-outline" onClick={() => { setMenuOpen(false); navigate("/agent/login"); }}>Login</button>
        <button className="btn-s btn-gold" onClick={() => { setMenuOpen(false); navigate("/agent/register"); }}>Register</button>
      </div>
    </div>
  );

  if (variant === "home") {
    return (
      <nav className={cn("nav nav--home", scrolled && "scrolled")}>
        <div className="nav-glass">
          <Link to="/" className="logo">Huj<span>me</span></Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/search">Packages</Link>
            <Link to="/compare">Compare</Link>
            <a href="#hiw">About Us</a>
          </div>
          <div className="nav-right">
            <Link to="/agent/register" className="btn-agent">Become an Agent</Link>
            <button className="btn-s btn-ghost" onClick={() => navigate("/agent/login")}>Login</button>
            <button className="btn-s btn-gold" onClick={() => navigate("/agent/register")}>Register</button>
            <button className="mob-menu" aria-label="Menu" onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? <Icons.X size={24} /> : <Icons.Menu size={24} />}
            </button>
          </div>
        </div>
        {mobileMenu}
      </nav>
    );
  }

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="logo">Huj<span>me</span></Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/search">Packages</Link>
          <Link to="/compare">Compare</Link>
          <a>About Us</a>
        </div>
        <div className="nav-right">
          <button className="btn-s btn-outline" onClick={() => navigate("/agent/login")}>Login</button>
          <button className="btn-s btn-gold" onClick={() => navigate("/agent/register")}>Register</button>
          <button className="mob-menu" aria-label="Menu" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <Icons.X size={24} /> : <Icons.Menu size={24} />}
          </button>
        </div>
      </div>
      {mobileMenu}
    </nav>
  );
}
