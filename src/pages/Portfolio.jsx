import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./Portfolio.css";

const categories = [
  "All",
  "Professional",
  "Healthcare",
  "Restaurants",
  "Small Business",
  "Corporate",
  "E-commerce",
  "Education",
  "Real Estate",
  "Hospitality",
  "Creative",
];

const projects = [
  { name: "The Academic Profile", slug: "academic-profile", type: "Professor Portfolio", category: "Professional", color: "project-blue" },
  { name: "Modern Healthcare", slug: "modern-healthcare", type: "Clinic Website", category: "Healthcare", color: "project-peach" },
  { name: "The Golden Table", slug: "golden-table", type: "Restaurant Website", category: "Restaurants", color: "project-gold" },
  { name: "Urban Boutique", slug: "urban-boutique", type: "Fashion Business", category: "Small Business", color: "project-rose" },
  { name: "Nexa Digital", slug: "nexa-digital", type: "Corporate Website", category: "Corporate", color: "project-blue" },
  { name: "Aura Collections", slug: "aura-collections", type: "Online Store", category: "E-commerce", color: "project-rose" },
  { name: "Bright Future Academy", slug: "bright-future-academy", type: "Education Website", category: "Education", color: "project-gold" },
  { name: "Evergreen Estates", slug: "evergreen-estates", type: "Real Estate Website", category: "Real Estate", color: "project-peach" },
  { name: "The Grand Retreat", slug: "grand-retreat", type: "Hotel Website", category: "Hospitality", color: "project-blue" },
  { name: "Creative Canvas", slug: "creative-canvas", type: "Artist Portfolio", category: "Creative", color: "project-rose" },
  // Built from sample_websites/ with `npm run build:samples`
  { name: "Aurelia Grand Hotel", slug: "aurelia-hotel", type: "Hotel Website", category: "Hospitality", color: "project-gold" },
  { name: "Clarity Clinic", slug: "clarity-clinic", type: "Clinic Website", category: "Healthcare", color: "project-blue" },
  { name: "FlowSync", slug: "flowsync", type: "Software Product Website", category: "Corporate", color: "project-peach" },
  { name: "Nexora Studio", slug: "nexora-studio", type: "Creative Studio Website", category: "Creative", color: "project-rose" },
  { name: "Olive & Ember", slug: "olive-ember", type: "Restaurant Website", category: "Restaurants", color: "project-peach" },
  { name: "Saffron & Sage", slug: "saffron-sage", type: "Restaurant Website", category: "Restaurants", color: "project-gold" },
];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="page portfolio-page">
      <section className="page-hero">
        <div className="hero-copy">
        <span className="eyebrow">OUR WORK</span>
        <h1>Ideas, concepts &<br /><span>digital possibilities.</span></h1>
        <p>Explore website concepts across industries and discover what your own digital presence could look like.</p>
        </div>

        <div className="hero-wall" aria-hidden="true">
          {projects.slice(0, 6).map((project) => (
            <div className={`wall-tile ${project.color}`} key={project.name}>
              <span>{project.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section portfolio-section">
        <div className="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "filter-button active" : "filter-button"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <a className="project-card" key={project.name} href={`/demos/${project.slug}/index.html`}>
              <div className={`project-art ${project.color}`}>
                <img className="project-shot" src={`/demos/previews/${project.slug}.jpg`} alt={`${project.name} website preview`} loading="lazy" />
                <span className="project-art-category">{project.category}</span>
              </div>
              <div className="project-info">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type} Concept</p>
                </div>
                <ArrowUpRight size={20} />
              </div>
            </a>
          ))}
        </div>

        <div className="portfolio-note">
          <strong>Concepts & Demonstrations</strong>
          <p>
            These projects are sample concepts created to demonstrate our design
            and development capabilities. They are not represented as completed
            client projects.
          </p>
        </div>
      </section>

      <section className="bottom-cta">
        <span className="eyebrow">YOUR BUSINESS COULD BE NEXT</span>
        <h2>Let's create something <span>unique.</span></h2>
        <p>Have a project in mind? We'd love to hear about it.</p>
        <Link to="/contact" className="primary-button">Start Your Project <ArrowUpRight size={18} /></Link>
      </section>
    </div>
  );
}

export default Portfolio;
