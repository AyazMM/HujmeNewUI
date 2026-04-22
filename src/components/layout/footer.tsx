import { Link } from "react-router-dom";
import { Icons } from "../../lib/icons";

const socials = [
  { Icon: Icons.Instagram, href: "https://instagram.com/hujme", label: "Instagram" },
  { Icon: Icons.Facebook, href: "https://facebook.com/hujme", label: "Facebook" },
  { Icon: Icons.Twitter, href: "https://twitter.com/hujme", label: "Twitter" },
  { Icon: Icons.Youtube, href: "https://youtube.com/@hujme", label: "YouTube" },
  { Icon: Icons.Linkedin, href: "https://linkedin.com/company/hujme", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="footer">
      {/* ── Newsletter strip ── */}
      <div className="ft-newsletter">
        <div className="ft-newsletter-inner">
          <div className="ft-nl-text">
            <Icons.Envelope size={22} />
            <div>
              <strong>Stay Connected</strong>
              <span>Get exclusive deals, travel tips &amp; Hajj/Umrah guides straight to your inbox</span>
            </div>
          </div>
          <form className="ft-nl-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" />
            <button type="submit"><Icons.Send size={16} /> Subscribe</button>
          </form>
        </div>
      </div>

      {/* ── Main footer ── */}
      <div className="ft-main">
        <div className="ft-inner">
          {/* Left — Brand + social + WhatsApp */}
          <div className="ft-brand">
            <div className="logo">Huj<span>me</span></div>
            <p className="ft-tagline">
              India's first aggregator for Hajj &amp; Umrah travel. Compare verified agencies, find the best packages, and book with confidence.
            </p>

            <div className="ft-social-row">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                   className="ft-social-icon" aria-label={label} title={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>

            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
               className="ft-whatsapp">
              <Icons.Whatsapp size={20} weight="fill" />
              <div>
                <span className="ft-wa-label">Chat with us on WhatsApp</span>
                <span className="ft-wa-num">+91 98765 43210</span>
              </div>
            </a>
          </div>

          {/* Middle — Link columns */}
          <div className="ft-links-grid">
            <div className="ft-col">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Contact</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
            </div>
            <div className="ft-col">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms &amp; Conditions</a>
              <a href="#">Cancellation Policy</a>
              <a href="#">Refund Policy</a>
            </div>
            <div className="ft-col">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">FAQs</a>
              <a href="#">Customer Support</a>
              <a href="#">Feedback</a>
            </div>
            <div className="ft-col">
              <h4>For Agents</h4>
              <Link to="/agent/register">Become an Agent</Link>
              <Link to="/agent/login">Agent Login</Link>
              <a href="#">Agency Guidelines</a>
              <a href="#">Commission Structure</a>
            </div>
          </div>

          {/* Right — Office + Map */}
          <div className="ft-office">
            <h4>Head Office</h4>
            <div className="ft-map-wrap">
              <iframe
                title="Hujme Head Office"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.7!2d72.877!3d19.076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNTInMzcuMiJF!5e0!3m2!1sen!2sin!4v1"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="ft-address">
              <Icons.MapPin size={16} />
              <div>
                <strong>Hujme Travel Solutions Pvt. Ltd.</strong>
                <span>12th Floor, Trade Centre, BKC,<br />Mumbai, Maharashtra 400051</span>
              </div>
            </div>
            <div className="ft-contact-row">
              <a href="tel:+912212345678"><Icons.Phone size={14} /> +91 22 1234 5678</a>
              <a href="mailto:support@hujme.com"><Icons.Envelope size={14} /> support@hujme.com</a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="ft-bottom">
        <div className="ft-bottom-inner">
          <span>&copy; 2026 Hujme Travel Solutions Pvt. Ltd. All rights reserved.</span>
          <span className="ft-bottom-tag">Made with care for the Ummah</span>
        </div>
      </div>
    </footer>
  );
}
