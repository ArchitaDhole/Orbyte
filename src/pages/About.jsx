
import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, HeartHandshake, Lightbulb, Target } from "lucide-react";

const values = [
  {
    icon: <Target />,
    title: "Purpose Before Pixels",
    text: "Every design decision starts with understanding the people and goals behind a project.",
  },
  {
    icon: <Lightbulb />,
    title: "Creativity With Clarity",
    text: "We believe beautiful design should also be intuitive, useful, and easy to navigate.",
  },
  {
    icon: <HeartHandshake />,
    title: "Built Together",
    text: "We value collaboration, honest communication, and keeping clients involved throughout the journey.",
  },
  {
    icon: <Compass />,
    title: "Always Moving Forward",
    text: "We embrace modern tools and ideas to create digital experiences that keep evolving.",
  },
];

function About() {
  return (
    <div className="page about-page">
      <section className="page-hero">
        <div className="hero-copy">
        <span className="eyebrow">ABOUT OUR STUDIO</span>
        <h1>Good design.<br /><span>Meaningful digital work.</span></h1>
        <p>
          We bring creativity and technology together to help businesses
          build a confident, memorable, and effective online presence.
        </p>
        </div>

        <div className="hero-arch" aria-hidden="true">
          <img src="/brand/logo.webp" alt="" />
          <small>Ideas · Design · Development</small>
        </div>
      </section>

      <section className="section about-story">
        <div className="about-story-visual">
          <img className="about-symbol" src="/brand/logo.webp" alt="Orbyte logo" />
          <span>DESIGN · DEVELOPMENT · DIGITAL</span>
          <p className="about-story-quote">Every great digital experience starts with an idea.</p>
        </div>

        <div className="about-story-content">
          <span className="eyebrow">OUR APPROACH</span>
          <h2>We don't just build websites.<br /><span>We build possibilities.</span></h2>
          <p>
            A website is often the first impression people have of a business.
            It should communicate clearly, feel trustworthy, and make it easy
            for visitors to take the next step.
          </p>
          <p>
            Our approach combines thoughtful design, practical development,
            and an understanding of what each project is trying to achieve.
            We work collaboratively to turn ideas into digital experiences
            that are purposeful and easy to use.
          </p>
          <Link to="/services" className="text-button">
            Explore What We Do <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="section values-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT GUIDES US</span>
            <h2>Our values, <span>our work.</span></h2>
          </div>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.title}>
              <div className="service-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bottom-cta">
        <span className="eyebrow">LET'S CREATE TOGETHER</span>
        <h2>Have a vision? <span>Let's build it.</span></h2>
        <p>We're ready to hear about your ideas and help bring them to life.</p>
        <Link to="/contact" className="primary-button">Start a Project <ArrowUpRight size={18} /></Link>
      </section>
    </div>
  );
}

export default About;
