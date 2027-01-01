import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="nav-brand">
            <img className="brand-symbol" src="/brand/logo.webp" alt="" />
            <span className="brand-text">
              <strong>Orbyte</strong>
              <small>DESIGN · DEVELOPMENT · DIGITAL</small>
            </span>
          </Link>

          <p>
            Thoughtful design. Powerful development.
            Digital experiences built to move businesses forward.
          </p>

          <Link to="/contact" className="footer-cta">
            Let’s build something <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Our Work</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-column">
          <h2>What We Do</h2>
          <Link to="/services">Website Design</Link>
          <Link to="/services">Web Development</Link>
          <Link to="/services">E-commerce</Link>
          <Link to="/services">SEO Optimization</Link>
          <Link to="/services">Website Maintenance</Link>
        </div>

        <div className="footer-column">
          <h2>Get in Touch</h2>
          <Link to="/contact">Start a Project</Link>

          <a href="mailto:architaacdhole@gmail.com">
            <Mail size={15} /> Email Us
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Orbyte. All rights reserved.</span>
        <span>Designed with purpose. Built with precision.</span>
      </div>
    </footer>
  );
}

export default Footer;