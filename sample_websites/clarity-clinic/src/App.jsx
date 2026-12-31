
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  HeartPulse,
  Stethoscope,
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Activity,
  Users,
  ChevronDown,
  CheckCircle2,
  Plus,
} from "lucide-react";
import "./App.css";

const services = [
  {
    icon: HeartPulse,
    title: "Cardiology",
    desc: "Comprehensive heart health assessments and preventive cardiac care.",
  },
  {
    icon: Stethoscope,
    title: "General Medicine",
    desc: "Everyday healthcare, consultations and personalized treatment plans.",
  },
  {
    icon: Activity,
    title: "Diagnostics",
    desc: "Modern diagnostic services and routine health screening.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    desc: "Wellness checkups and proactive support for long-term health.",
  },
];

const faqs = [
  {
    q: "How can I book an appointment?",
    a: "You can use the appointment enquiry form on this page or contact the clinic directly by phone.",
  },
  {
    q: "Do you accept walk-in patients?",
    a: "Walk-ins may be accommodated depending on availability. We recommend contacting the clinic before visiting.",
  },
  {
    q: "What should I bring to my appointment?",
    a: "If available, bring previous medical reports, your current prescription list and any relevant health records.",
  },
  {
    q: "Do you offer preventive health checkups?",
    a: "Yes. The clinic demo includes preventive wellness consultations and routine health screening services.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    department: "General Medicine",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="clarity">
      <div className="topbar">
        <span><Clock size={14} /> Mon – Sat: 9:00 AM – 8:00 PM</span>
        <a href="tel:+910000000000"><Phone size={14} /> Emergency & General Enquiries</a>
      </div>

      <nav className="navbar">
        <a href="#home" className="clinic-brand">
          <span className="brand-icon"><Plus size={25} strokeWidth={3} /></span>
          <span>
            CLARITY
            <small>MULTISPECIALITY CLINIC</small>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#services" onClick={closeMenu}>Departments</a>
          <a href="#doctor" onClick={closeMenu}>Our Doctor</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a className="nav-appointment" href="#appointment" onClick={closeMenu}>
            Book Appointment <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-label">
            <HeartPulse size={17} /> YOUR HEALTH. OUR PRIORITY.
          </div>

          <h1>Care that puts<br /> <em>you first.</em></h1>

          <p>
            Thoughtful healthcare, experienced professionals and a
            welcoming environment. Because your wellbeing deserves
            nothing less.
          </p>

          <div className="hero-actions">
            <a href="#appointment" className="btn-primary">
              Book a Consultation <ArrowRight size={17} />
            </a>
            <a href="#services" className="btn-outline">
              Explore Our Services
            </a>
          </div>

          <div className="hero-trust">
            <ShieldCheck size={18} />
            <span>Patient-focused care · Modern facilities · Trusted professionals</span>
          </div>
        </motion.div>

        <div className="hero-side-note">
          <span>HEALTHCARE</span>
          <span>WITH A HUMAN TOUCH</span>
        </div>
      </section>

      <section className="trust-strip">
        <div>
          <ShieldCheck />
          <span><strong>Patient First</strong><small>Care with compassion</small></span>
        </div>
        <div>
          <Stethoscope />
          <span><strong>Expert Consultation</strong><small>Professional guidance</small></span>
        </div>
        <div>
          <Activity />
          <span><strong>Modern Facilities</strong><small>Comfortable care environment</small></span>
        </div>
        <div>
          <Users />
          <span><strong>Personal Attention</strong><small>Every patient matters</small></span>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85"
            alt="Healthcare professional in a modern clinic"
          />
          <div className="about-image-card">
            <HeartPulse />
            <strong>Your health journey</strong>
            <span>Starts with the right care.</span>
          </div>
        </div>

        <div className="about-content">
          <span className="eyebrow">WELCOME TO CLARITY</span>
          <h2>Healthcare with<br /><em>heart and purpose.</em></h2>
          <p>
            At Clarity Clinic, we believe quality healthcare begins with
            listening. Our approach combines professional medical guidance,
            thoughtful communication and a comfortable environment.
          </p>
          <p>
            From routine consultations to preventive health assessments,
            we're here to help you make informed decisions about your wellbeing.
          </p>

          <div className="about-points">
            <span><CheckCircle2 /> Personalized consultations</span>
            <span><CheckCircle2 /> Patient-friendly environment</span>
            <span><CheckCircle2 /> Focus on preventive wellness</span>
          </div>

          <a className="text-link" href="#doctor">
            Meet Our Doctor <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR DEPARTMENTS</span>
            <h2>Care for every<br /><em>stage of life.</em></h2>
          </div>
          <p>
            A thoughtful approach to everyday health,<br />
            prevention and specialized consultations.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="service-icon"><Icon /></div>
                <span className="service-number">0{i + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#appointment" aria-label={`Enquire about ${service.title}`}>
                  Enquire Now <ArrowUpRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="doctor section" id="doctor">
        <div className="doctor-content">
          <span className="eyebrow">MEET YOUR DOCTOR</span>
          <h2>Experience meets<br /><em>compassion.</em></h2>
          <p>
            Meet the professional behind your care. At Clarity Clinic,
            every consultation is built around understanding your concerns,
            explaining your options and helping you feel confident
            throughout your healthcare journey.
          </p>

          <div className="doctor-profile">
            <div className="doctor-avatar">
              <Stethoscope />
            </div>
            <div>
              <h3>Dr. Ananya Mehta</h3>
              <span>Consultant Physician</span>
              <small>MBBS · MD General Medicine</small>
            </div>
          </div>

          <div className="doctor-note">
            <ShieldCheck />
            <span>
              Professional, patient-focused consultations in a
              comfortable and welcoming setting.
            </span>
          </div>

          <a className="btn-primary" href="#appointment">
            Schedule a Visit <ArrowRight size={17} />
          </a>
        </div>

        <div className="doctor-image">
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85"
            alt="Doctor portrait for clinic website demonstration"
          />
          <div className="doctor-image-caption">
            <span>COMPASSIONATE CARE</span>
            <strong>Every patient.<br />Every conversation.</strong>
          </div>
        </div>
      </section>

      <section className="appointment section" id="appointment">
        <div className="appointment-info">
          <span className="eyebrow">LET'S GET YOU THE CARE YOU NEED</span>
          <h2>Your health<br />can't <em>wait.</em></h2>
          <p>
            Take the first step towards better wellbeing.
            Send an appointment enquiry and our team will help you
            with the next steps.
          </p>

          <div className="contact-item">
            <div><Phone /></div>
            <span><small>CALL OUR CLINIC</small><strong>+91 00000 00000</strong></span>
          </div>

          <div className="contact-item">
            <div><MapPin /></div>
            <span><small>VISIT US</small><strong>Central Pune, Maharashtra</strong></span>
          </div>

          <div className="contact-item">
            <div><Clock /></div>
            <span><small>CLINIC HOURS</small><strong>Mon – Sat, 9 AM – 8 PM</strong></span>
          </div>
        </div>

        <form className="appointment-form" onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}>
          <h3>Appointment Enquiry</h3>
          <p>Share your details to request a consultation.</p>

          {submitted ? (
            <div className="form-success">
              <CheckCircle2 size={42} />
              <h4>Enquiry submitted!</h4>
              <p>
                Thank you, {form.name || "there"}. This is a demo form;
                no real clinic appointment has been booked.
              </p>
              <button type="button" className="btn-primary" onClick={() => setSubmitted(false)}>
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <>
              <label>
                Full Name
                <input
                  name="name"
                  value={form.name}
                  onChange={updateForm}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Phone Number
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateForm}
                    placeholder="+91"
                    pattern="[0-9+() -]{8,16}"
                    required
                  />
                </label>
                <label>
                  Email Address
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateForm}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <label>
                Department
                <select name="department" value={form.department} onChange={updateForm}>
                  <option>General Medicine</option>
                  <option>Cardiology</option>
                  <option>Diagnostics</option>
                  <option>Preventive Care</option>
                </select>
              </label>

              <label>
                Preferred Date
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={updateForm}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </label>

              <label>
                Message <span className="optional">(Optional)</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateForm}
                  placeholder="Any appointment-related information?"
                  rows="3"
                />
              </label>

              <button type="submit" className="btn-primary form-submit">
                Send Appointment Enquiry <ArrowUpRight size={17} />
              </button>

              <small className="form-disclaimer">
                Demo form only. No patient information is stored or sent.
              </small>
            </>
          )}
        </form>
      </section>

      <section className="faq section" id="faq">
        <div className="faq-intro">
          <span className="eyebrow">PATIENT INFORMATION</span>
          <h2>Here to make<br /><em>things clearer.</em></h2>
          <p>Have a question before your visit? Here are a few helpful answers.</p>
          <a href="#appointment" className="text-link">
            Contact the Clinic <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <div className={`faq-item ${openFaq === i ? "active" : ""}`} key={item.q}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {item.q}
                <ChevronDown />
              </button>
              {openFaq === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div>
          <span className="eyebrow">A HEALTHIER TOMORROW STARTS TODAY</span>
          <h2>Let's take care<br />of <em>you.</em></h2>
        </div>
        <a href="#appointment" className="btn-primary">
          Request an Appointment <ArrowUpRight size={17} />
        </a>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="clinic-brand footer-brand">
            <span className="brand-icon"><Plus size={25} strokeWidth={3} /></span>
            <span>CLARITY<small>MULTISPECIALITY CLINIC</small></span>
          </a>

          <p>
            Thoughtful healthcare.<br />
            A human touch in every consultation.
          </p>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#services">Departments</a>
            <a href="#doctor">Our Doctor</a>
            <a href="#appointment">Appointments</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Clarity Clinic. Fictional website demo.</span>
          <span>Designed with care by Architaa Studio</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
