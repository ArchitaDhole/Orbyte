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
  { name: "The Academic Profile", type: "Professor Portfolio", category: "Professional", color: "project-blue" },
  { name: "Modern Healthcare", type: "Clinic Website", category: "Healthcare", color: "project-peach" },
  { name: "The Golden Table", type: "Restaurant Website", category: "Restaurants", color: "project-gold" },
  { name: "Urban Boutique", type: "Fashion Business", category: "Small Business", color: "project-rose" },
  { name: "Nexa Digital", type: "Corporate Website", category: "Corporate", color: "project-blue" },
  { name: "Aura Collections", type: "Online Store", category: "E-commerce", color: "project-rose" },
  { name: "Bright Future Academy", type: "Education Website", category: "Education", color: "project-gold" },
  { name: "Evergreen Estates", type: "Real Estate Website", category: "Real Estate", color: "project-peach" },
  { name: "The Grand Retreat", type: "Hotel Website", category: "Hospitality", color: "project-blue" },
  { name: "Creative Canvas", type: "Artist Portfolio", category: "Creative", color: "project-rose" },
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
        <span className="eyebrow">OUR WORK</span>
        <h1>Ideas, concepts &<br /><span>digital possibilities.</span></h1>
        <p>Explore website concepts across industries and discover what your own digital presence could look like.</p>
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
            <article className="project-card" key={project.name}>
              <div className={`project-art ${project.color}`}>
                <div className="project-art-window">
                  <div className="project-art-bar" />
                  <div className="project-art-lines">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="project-art-block" />
                </div>
                <span className="project-art-category">{project.category}</span>
              </div>
              <div className="project-info">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type} Concept</p>
                </div>
                <ArrowUpRight size={20} />
              </div>
            </article>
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
