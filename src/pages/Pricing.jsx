
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";

const pricingFactors = [
  "Number of pages and sections",
  "Design complexity and customization",
  "Required features and integrations",
  "Content and product volume",
  "Domain and hosting requirements",
  "Ongoing maintenance and support",
];

const projectTypes = [
  { title: "Landing Pages", text: "Focused single-page websites for campaigns, services, and product launches." },
  { title: "Business Websites", text: "Multi-page websites for businesses, professionals, and organizations." },
  { title: "E-commerce Websites", text: "Online stores with product catalogues, shopping features, and integrations." },
  { title: "Custom Projects", text: "Unique platforms, advanced functionality, and specialized digital experiences." },
];

function Pricing() {
  return (
    <div className="page pricing-page">
      <section className="page-hero">
        <div className="hero-copy">
        <span className="eyebrow">PRICING & PROPOSALS</span>
        <h1>Clear scope.<br /><span>Thoughtful pricing.</span></h1>
        <p>Affordable website development starts with a clear scope. We build a proposal around your requirements, priorities, and budget.</p>
        <Link to="/contact" className="primary-button">
          Get a Project Quote <ArrowUpRight size={18} />
        </Link>
        </div>

        <div className="proposal-sheet">
          <strong>Your proposal</strong>
          <ul>
            {["Project scope", "Pages and features", "Timeline", "Price breakdown", "Optional add-ons"].map((item) => (
              <li key={item}>
                <span>{item}</span>
                <Check size={16} />
              </li>
            ))}
          </ul>
          <p>Agreed with you before work begins.</p>
        </div>
      </section>

      <section className="section pricing-section">
        <div className="pricing-intro">
          <span className="eyebrow">HOW WE PRICE PROJECTS</span>
          <h2>Built around <span>your needs.</span></h2>
          <p>
            Rather than forcing every business into the same package,
            we scope projects based on what you actually need.
            This helps us recommend the right solution without unnecessary extras.
          </p>
        </div>

        <div className="pricing-grid">
          {projectTypes.map((type) => (
            <article className="pricing-card" key={type.title}>
              <h3>{type.title}</h3>
              <p>{type.text}</p>
              <Link to="/contact">Request Pricing <ArrowUpRight size={16} /></Link>
            </article>
          ))}
        </div>

        <div className="pricing-details">
          <div>
            <span className="eyebrow">YOUR PROPOSAL</span>
            <h2>What determines<br /><span>the final price?</span></h2>
            <p>We'll discuss the scope with you before work begins.</p>
          </div>

          <ul>
            {pricingFactors.map((factor) => (
              <li key={factor}><Check size={18} /> {factor}</li>
            ))}
          </ul>
        </div>

        <div className="pricing-note">
          <h3>Additional costs, explained upfront</h3>
          <p>
            Domain registration, hosting, paid third-party services, and
            optional ongoing maintenance may have separate costs.
            These will be discussed clearly in your proposal before you commit.
          </p>
        </div>
      </section>

      <section className="bottom-cta">
        <span className="eyebrow">LET'S PLAN YOUR PROJECT</span>
        <h2>Get a quote <span>that makes sense.</span></h2>
        <p>Share your requirements and we'll help you understand the scope and cost.</p>
        <Link to="/contact" className="primary-button">Request a Quote <ArrowUpRight size={18} /></Link>
      </section>
    </div>
  );
}

export default Pricing;
