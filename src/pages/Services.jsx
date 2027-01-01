import { Link } from "react-router-dom";
import { ArrowUpRight, Palette, Code2, Smartphone, Building2, ShoppingCart, UserRound, PanelsTopLeft, RefreshCw, Globe, Search, Rocket, Wrench } from "lucide-react";
import ServiceDemo from "../components/ServiceDemos";
import "./Services.css";

const slug = (title) => title.toLowerCase().replace(/[^a-z]+/g, "-");

const jumpTo = (id) =>
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });

const services = [
  { icon: <Palette />, title: "Website Design & UI/UX", text: "Modern visual design, intuitive layouts, and user-focused experiences that reflect your brand." },
  { icon: <Code2 />, title: "Website Development", text: "Fast, functional, and dependable websites built with modern web technologies." },
  { icon: <Smartphone />, title: "Responsive Websites", text: "Websites that adapt smoothly to smartphones, tablets, laptops, and desktop screens." },
  { icon: <Building2 />, title: "Business & Company Websites", text: "Professional digital platforms to introduce your business, services, team, and brand." },
  { icon: <ShoppingCart />, title: "E-commerce Websites", text: "Online storefronts with product displays, shopping experiences, and purchase integrations." },
  { icon: <UserRound />, title: "Portfolio Websites", text: "Personal and professional websites to showcase your work, achievements, and expertise." },
  { icon: <PanelsTopLeft />, title: "Landing Pages", text: "Focused, conversion-oriented pages for products, services, campaigns, and launches." },
  { icon: <RefreshCw />, title: "Website Redesign", text: "Refresh outdated websites with a modern appearance, improved usability, and better structure." },
  { icon: <Globe />, title: "Domain & Hosting Setup", text: "Guidance with domain configuration, hosting selection, and website publishing." },
  { icon: <Search />, title: "SEO Optimization", text: "Search-friendly structure, metadata, performance improvements, and essential on-page SEO." },
  { icon: <Rocket />, title: "Website Deployment", text: "Deployment, launch preparation, and configuration to get your website online." },
  { icon: <Wrench />, title: "Maintenance & Updates", text: "Ongoing improvements, content updates, troubleshooting, and technical support." },
];

function Services() {
  return (
    <div className="page services-page">
      <section className="page-hero">
        <div className="hero-copy">
        <span className="eyebrow">WEBSITE DESIGN SERVICES</span>
        <h1>Everything you need<br /><span>to grow online.</span></h1>
        <p>From business website development to portfolio websites and responsive website design, we bring design and development together.</p>
        <Link to="/contact" className="primary-button">
          Discuss Your Project <ArrowUpRight size={18} />
        </Link>
        </div>

        <ol className="hero-index">
          {services.map((service) => (
            <li key={service.title}>
              <button type="button" onClick={() => jumpTo(slug(service.title))}>
                {service.title}
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="section services-section">
        <h2 className="visually-hidden">What we offer</h2>
        <p className="services-intro">Each service has a small demo. Click, drag and type to see what it means.</p>

        <div className="service-list">
          {services.map((service, index) => {
            return (
              <article className="service-row" id={slug(service.title)} key={service.title}>
                <div className="service-about">
                  <div className="service-icon">{service.icon}</div>
                  <span className="service-number">SERVICE {String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <Link to="/contact" aria-label={`Enquire about ${service.title}`}>
                    Discuss this service <ArrowUpRight size={16} />
                  </Link>
                </div>
                <div className="sd-stage">
                  <ServiceDemo index={index} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bottom-cta">
        <span className="eyebrow">NOT SURE WHAT YOU NEED?</span>
        <h2>Let's find the <span>right solution.</span></h2>
        <p>Tell us about your business and goals. We'll help you plan the right website.</p>
        <Link to="/contact" className="primary-button">Request a Consultation <ArrowUpRight size={18} /></Link>
      </section>
    </div>
  );
}

export default Services;
