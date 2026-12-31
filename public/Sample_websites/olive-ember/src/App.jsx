
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  MapPin,
  Clock,
  Star,
  ChevronDown,
  Utensils,
  Flame,
  Leaf,
  Wine,
} from "lucide-react";
import "./App.css";

const dishes = [
  {
    name: "Burrata & Heirloom Tomato",
    category: "STARTER",
    price: "₹590",
    description: "Creamy burrata, sweet tomatoes, basil oil & toasted sourdough.",
    image:
      "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Wild Mushroom Risotto",
    category: "SIGNATURE",
    price: "₹890",
    description: "Slow-cooked arborio rice, forest mushrooms & aged parmesan.",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Charcoal-Grilled Tenderloin",
    category: "MAIN COURSE",
    price: "₹1,490",
    description: "Herb butter, roasted baby potatoes & red wine jus.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dark Chocolate Fondant",
    category: "DESSERT",
    price: "₹490",
    description: "Warm chocolate cake, vanilla bean ice cream & berries.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
  },
];

const faqs = [
  {
    q: "Do I need to make a reservation?",
    a: "Walk-ins are welcome, but we recommend reserving a table, especially for weekends and special occasions.",
  },
  {
    q: "Do you offer vegetarian options?",
    a: "Absolutely. Our menu includes thoughtfully prepared vegetarian dishes and seasonal options.",
  },
  {
    q: "Can you accommodate special occasions?",
    a: "Yes! Tell us about your celebration when making an enquiry and our team will help you plan.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    guests: "2 Guests",
    time: "7:00 PM",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="restaurant">
      <nav className="navbar">
        <a className="brand" href="#home">
          OLIVE <span>&</span> EMBER
          <small>MODERN DINING</small>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>The Menu</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="nav-reserve" href="#reserve" onClick={() => setMenuOpen(false)}>
            Reserve a Table <ArrowUpRight size={15} />
          </a>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow"><span /> GOOD FOOD. GOOD MOOD. <span /></span>
          <h1>A little fire.<br /><em>A lot of flavour.</em></h1>
          <p>Where seasonal ingredients, open flames and beautiful moments come together.</p>
          <div className="hero-actions">
            <a href="#menu" className="btn-primary">Explore Our Menu <ArrowUpRight size={17} /></a>
            <a href="#story" className="btn-text">Discover our story</a>
          </div>
        </motion.div>
        <div className="hero-bottom">
          <span><MapPin size={15} /> Pune, Maharashtra</span>
          <span>EST. 2024 — MADE WITH PASSION</span>
          <span><Star size={15} fill="currentColor" /> 4.9 / 5 — DEMO RATING</span>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85"
            alt="Warm restaurant dining atmosphere"
          />
          <div className="image-label">A PLACE TO SLOW DOWN</div>
        </div>
        <div className="story-copy">
          <span className="eyebrow dark">OUR PHILOSOPHY</span>
          <h2>Food is more<br />than <em>what's on</em><br />your plate.</h2>
          <p>
            At Olive & Ember, we believe the best meals are the ones that
            bring people together. Inspired by seasonal produce, honest
            ingredients and the magic of fire, our kitchen creates food
            that feels familiar yet wonderfully unexpected.
          </p>
          <p>
            Every plate has a story. Every table has a place for you.
          </p>
          <a className="underlined-link" href="#experience">
            Meet the experience <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark">FROM OUR KITCHEN</span>
            <h2>Made to be <em>savoured.</em></h2>
          </div>
          <p>A glimpse of our favourites.<br />Fresh ingredients, unforgettable flavour.</p>
        </div>

        <div className="dish-grid">
          {dishes.map((dish, i) => (
            <motion.article
              className="dish-card"
              key={dish.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="dish-image">
                <img src={dish.image} alt={dish.name} loading="lazy" />
                <span>{dish.category}</span>
              </div>
              <div className="dish-info">
                <div className="dish-title">
                  <h3>{dish.name}</h3>
                  <strong>{dish.price}</strong>
                </div>
                <p>{dish.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="menu-note">Sample menu & prices for demonstration purposes.</p>
      </section>

      <section className="experience" id="experience">
        <div className="experience-image" />
        <div className="experience-copy">
          <span className="eyebrow">THE OLIVE & EMBER EXPERIENCE</span>
          <h2>Come for the food.<br /><em>Stay for the feeling.</em></h2>
          <p>
            Soft lights, the scent of fresh herbs, a glass poured just right,
            and a table full of stories waiting to happen.
          </p>
          <div className="experience-features">
            <div><Flame /><span>Open-fire cooking</span></div>
            <div><Leaf /><span>Seasonal ingredients</span></div>
            <div><Wine /><span>Curated wine selection</span></div>
          </div>
          <a href="#reserve" className="btn-primary">Find Your Table <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="reserve section" id="reserve">
        <div className="reserve-copy">
          <span className="eyebrow dark">YOUR TABLE IS WAITING</span>
          <h2>Make a moment<br /><em>of it.</em></h2>
          <p>Whether it's a quiet dinner for two or a gathering of your favourite people, we'd love to have you.</p>
          <div className="reserve-detail"><Clock /> <span>Tuesday – Sunday<br />12:00 PM – 11:00 PM</span></div>
          <div className="reserve-detail"><MapPin /> <span>Central Pune, Maharashtra<br />India</span></div>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit}>
          <h3>Reserve a Table</h3>
          <p>Tell us a little about your visit.</p>
          {submitted ? (
            <div className="success-message">
              <Star size={30} />
              <h4>Thank you, {form.name}!</h4>
              <p>Your demo reservation enquiry has been recorded on this page. No real booking was sent.</p>
              <button type="button" className="btn-primary" onClick={() => setSubmitted(false)}>Make another enquiry</button>
            </div>
          ) : (
            <>
              <label>Your Name<input name="name" value={form.name} onChange={updateForm} required placeholder="Full name" /></label>
              <label>Email Address<input type="email" name="email" value={form.email} onChange={updateForm} required placeholder="you@example.com" /></label>
              <div className="form-row">
                <label>Date<input type="date" name="date" value={form.date} onChange={updateForm} required /></label>
                <label>Guests<select name="guests" value={form.guests} onChange={updateForm}><option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option><option>5 Guests</option><option>6+ Guests</option></select></label>
              </div>
              <label>Preferred Time<select name="time" value={form.time} onChange={updateForm}><option>12:00 PM</option><option>1:00 PM</option><option>6:00 PM</option><option>7:00 PM</option><option>8:00 PM</option><option>9:00 PM</option></select></label>
              <label>Anything special? <textarea name="message" value={form.message} onChange={updateForm} placeholder="Birthday, anniversary, dietary needs..." rows="3" /></label>
              <button className="btn-primary submit-btn" type="submit">Send Reservation Enquiry <ArrowUpRight size={17} /></button>
              <small>Demo form only. No live restaurant booking is connected.</small>
            </>
          )}
        </form>
      </section>

      <section className="faq section" id="faq">
        <div className="faq-intro">
          <span className="eyebrow dark">A FEW THINGS TO KNOW</span>
          <h2>Good to <em>know.</em></h2>
          <p>Everything you need before joining us at the table.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div className={`faq-item ${openFaq === i ? "active" : ""}`} key={item.q}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {item.q}<ChevronDown />
              </button>
              {openFaq === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div>
            <a className="brand footer-brand" href="#home">OLIVE <span>&</span> EMBER<small>MODERN DINING</small></a>
            <p>Good food. Good mood. Great company.</p>
          </div>
          <div className="footer-links">
            <a href="#story">Our Story</a>
            <a href="#menu">Menu</a>
            <a href="#reserve">Reservations</a>
            <a href="#faq">FAQs</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Olive & Ember. Fictional restaurant demo.</span>
          <span>Crafted with care.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
