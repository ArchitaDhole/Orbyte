
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Layers3,
  Globe,
} from "lucide-react";
import BeforeAfter from "../components/BeforeAfter";
import "./Home.css";

const services = [
  {
    icon: <Palette />,
    title: "Website Design",
    text: "Beautiful, intuitive interfaces that make your brand stand out.",
  },
  {
    icon: <Code2 />,
    title: "Web Development",
    text: "Fast, reliable, and scalable websites built for your business.",
  },
  {
    icon: <ShoppingBag />,
    title: "E-commerce",
    text: "Online stores designed to turn visitors into customers.",
  },
  {
    icon: <Smartphone />,
    title: "Responsive Websites",
    text: "Seamless digital experiences across mobile, tablet, and desktop.",
  },
];

const projects = [
  {
    category: "Healthcare",
    name: "Modern Healthcare",
    slug: "modern-healthcare",
    type: "Clinic Website Concept",
    color: "project-peach",
  },
  {
    category: "Hospitality",
    name: "The Golden Table",
    slug: "golden-table",
    type: "Restaurant Website Concept",
    color: "project-gold",
  },
  {
    category: "Professional",
    name: "The Academic Profile",
    slug: "academic-profile",
    type: "Professional Portfolio Concept",
    color: "project-blue",
  },
];

const process = [
  {
    title: "Talk",
    text: "We learn about your business, goals, audience, preferences and requirements.",
  },
  {
    title: "Plan",
    text: "We agree the structure, features, content, timeline and project scope.",
  },
  {
    title: "Design",
    text: "We create a clear, attractive design that matches your brand.",
  },
  {
    title: "Build",
    text: "We develop the website, add the features you need and test it across devices.",
  },
  {
    title: "Publish",
    text: "We finalise the project, connect your domain, go live and hand it over.",
  },
];

function Home() {
  return (
    <div className="page home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow-line" />
            YOUR DIGITAL PARTNER
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            We turn ideas into
            <span> digital experiences.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            From stunning websites to powerful digital solutions,
            we help businesses build a meaningful online presence.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link to="/contact" className="primary-button">
              Start Your Project <ArrowUpRight size={18} />
            </Link>

            <Link to="/portfolio" className="text-button">
              Explore Our Work <ArrowRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="hero-trust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <span>
              <Sparkles size={16} /> Thoughtful Design
            </span>
            <span>
              <Globe size={16} /> Modern Technology
            </span>
            <span>
              <Layers3 size={16} /> Complete Solutions
            </span>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="hero-orbit orbit-one" aria-hidden="true" />
          <div className="hero-orbit orbit-two" aria-hidden="true" />

          <div className="hero-image-frame">
            <img
              src="/morpankhbg.png"
              alt="Detailed peacock feather in emerald, turquoise, sapphire and gold"
            />
          </div>

          <div className="hero-image-caption">
            <span>DESIGN WITH PURPOSE</span>
            <strong>Digital, beautifully done.</strong>
          </div>

          <div className="hero-floating-card">
            <span className="floating-dot" />
            Built around your vision
          </div>
        </motion.div>
      </section>

      {/* INTRO */}
      <section className="intro-strip">
        <p>
          Your business deserves more than just a website.
          <strong> It deserves a digital presence that works.</strong>
        </p>
      </section>

      {/* SERVICES */}
      <section className="section services-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT WE DO</span>
            <h2>
              Digital solutions, <span>made meaningful.</span>
            </h2>
          </div>

          <Link to="/services" className="text-button">
            View All Services <ArrowRight size={17} />
          </Link>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.article
              className="service-card"
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>

              <Link
                to="/services"
                aria-label={`Explore ${service.title}`}
              >
                <ArrowUpRight size={19} />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* BEFORE & AFTER */}
      <section className="section redesign-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">BEFORE &amp; AFTER</span>
            <h2>
              Same business. <span>A whole new impression.</span>
            </h2>
          </div>

          <p className="heading-description">
            Drag the handle to see how a redesign can change the way a website feels.
          </p>
        </div>

        <BeforeAfter />

        <p className="concept-disclaimer">
          A demonstration concept for a fictional clinic, not a client project.
        </p>

        <div className="redesign-cta">
          <Link to="/contact" className="primary-button">
            Redesign My Website <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* WEBSITE PREVIEW SHOWCASE */}
      <section className="section work-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR WORK</span>
            <h2>
              Explore our <span>website concepts.</span>
            </h2>
          </div>

          <Link to="/portfolio" className="text-button">
            Explore Portfolio <ArrowRight size={17} />
          </Link>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.a
              href={`/demos/${project.slug}/index.html`}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              key={project.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
            >
              <div className={`project-art ${project.color}`}>
                {/* Browser-style preview frame */}
                <div className="preview-browser">
                  <div className="preview-browser-bar">
                    <div className="browser-dots">
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="browser-address">
                      {project.slug}.orbyte-preview
                    </div>

                    <Globe size={13} />
                  </div>

                  {/* Website screenshot */}
                  <div className="preview-screen">
                    <img
                      className="project-shot"
                      src={`/demos/previews/${project.slug}.jpg`}
                      alt={`${project.name} website screenshot preview`}
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Category badge */}
                <span className="project-art-category">
                  {project.category}
                </span>

                {/* Preview callout */}
                <div className="project-preview-label">
                  <span>
                    <Sparkles size={14} />
                    WEBSITE CONCEPT
                  </span>

                  <strong>
                    View Live Demo <ArrowUpRight size={16} />
                  </strong>
                </div>
              </div>

              {/* Project details */}
              <div className="project-info">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>

                <div className="project-open-icon">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <p className="concept-disclaimer">
          Explore our design concepts and interactive website demonstrations.
          These are showcase projects, not client work.
        </p>
      </section>

      {/* WHY ORBYTE */}
      <section className="why-section">
        <div className="why-content">
          <span className="eyebrow">WHY WORK WITH US</span>

          <h2>
            More than a website.
            <br />
            <span>A partner in your growth.</span>
          </h2>

          <p>
            We combine design, technology, and business understanding
            to create digital experiences that are clear, useful, and
            memorable.
          </p>

          <Link to="/about" className="light-button">
            Get to Know Us <ArrowRight size={17} />
          </Link>
        </div>

        <div className="why-points">
          <div>
            <span>01</span>
            <h3>Designed around you</h3>
            <p>Your goals guide every decision we make.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Built for every screen</h3>
            <p>Responsive experiences across modern devices.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Clear communication</h3>
            <p>A collaborative process without the confusion.</p>
          </div>

          <div>
            <span>04</span>
            <h3>Ready for what's next</h3>
            <p>Flexible solutions that can grow with you.</p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR PROCESS</span>
            <h2>
              From first idea <span>to launch.</span>
            </h2>
          </div>

          <p className="heading-description">
            A clear, collaborative process that keeps your project moving.
          </p>
        </div>

        <div className="process-grid">
          {process.map((item, index) => (
            <div className="process-card" key={item.title}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bottom-cta">
        <span className="eyebrow">HAVE AN IDEA?</span>

        <h2>
          Let's make it <span>happen.</span>
        </h2>

        <p>
          Tell us what you have in mind. We'll help you take it forward.
        </p>

        <Link to="/contact" className="primary-button">
          Start a Conversation <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default Home;
