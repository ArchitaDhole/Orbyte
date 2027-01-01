import { useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageCircle, CheckCircle2 } from "lucide-react";

const projectTypes = [
  "Website Design",
  "Website Development",
  "Business Website",
  "Portfolio Website",
  "Landing Page",
  "E-commerce Website",
  "Website Redesign",
  "Maintenance & Support",
  "Other",
];

const budgets = [
  "Under ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹20,000",
  "₹20,000 – ₹50,000",
  "₹50,000+",
  "Not sure yet",
];

const noSubscription = () => () => {};

function Contact() {
  // False in the prerendered HTML, true once React is running
  const ready = useSyncExternalStore(noSubscription, () => true, () => false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project_type: "",
    budget: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^\d{0,10}$/.test(value)) {
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!/^\d{10}$/.test(form.phone)) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    setLoading(true);

    const { error } = await import("../lib/supabase")
      .then(({ supabase }) => supabase.from("enquiries").insert([
      {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        project_type: form.project_type,
        budget: form.budget,
        message: form.message.trim(),
      },
    ]))
      .catch((failure) => ({ error: failure }));

    setLoading(false);

    if (error) {
      console.error("Enquiry submission error:", error);

      setStatus({
        type: "error",
        message:
          "We couldn't submit your enquiry right now. Please try again later.",
      });

      return;
    }

    setStatus({
      type: "success",
      message:
        "Your enquiry has been received! We'll get back to you soon.",
    });

    setForm({
      name: "",
      email: "",
      phone: "",
      project_type: "",
      budget: "",
      message: "",
    });
  };

  return (
    <div className="page contact-page">
      <section className="page-hero">
        <span className="eyebrow">LET'S WORK TOGETHER</span>

        <h1>
          Tell us about
          <br />
          <span>your next idea.</span>
        </h1>

        <p>
          Have a project in mind? Share your requirements with us.
          We'll help you figure out the right solution.
        </p>
      </section>

      <section className="section contact-section">
        <div className="contact-intro">
          <span className="eyebrow">START A PROJECT</span>

          <h2>
            Every great project
            <br />
            starts with a <span>conversation.</span>
          </h2>

          <p>
            Tell us a little about your business, your goals, and
            what you'd like to build. We'll review your enquiry
            and get in touch.
          </p>

          <div className="contact-detail">
            <Mail size={20} />

            <div>
              <strong>Email</strong>
              <p>architaacdhole@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <MessageCircle size={20} />

            <div>
              <strong>Project enquiries</strong>
              <p>We discuss scope, timeline, and pricing before work begins.</p>
            </div>
          </div>

          <Link to="/services" className="text-button">
            Explore our services <ArrowUpRight size={17} />
          </Link>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <h3>Project enquiry</h3>
            <p>Fill in the details below to get started.</p>
          </div>

          <fieldset className="form-grid" disabled={!ready}>
            <label>
              Your Name *
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name"
                required
                maxLength={100}
              />
            </label>

            <label>
              Email Address *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </label>

            <label>
              Mobile Number *
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                inputMode="numeric"
                required
              />
            </label>

            <label>
              Project Type *
              <select
                name="project_type"
                value={form.project_type}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>

                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-full">
              Estimated Budget
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
              >
                <option value="">Choose your budget</option>

                {budgets.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-full">
              Tell Us About Your Project *
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What kind of website are you looking for? Any features or ideas you have in mind?"
                rows={5}
                required
                minLength={10}
                maxLength={5000}
              />
            </label>
          </fieldset>

          <noscript>
            <p className="form-privacy">
              This form needs JavaScript. You can email architaacdhole@gmail.com instead.
            </p>
          </noscript>

          {status.message && (
            <div className={`form-status ${status.type}`}>
              {status.type === "success" && <CheckCircle2 size={18} />}
              <span>{status.message}</span>
            </div>
          )}

          <button
            type="submit"
            className="primary-button form-submit"
            disabled={!ready || loading}
          >
            {loading ? "Sending Enquiry..." : "Send Project Enquiry"}
            {!loading && <ArrowUpRight size={18} />}
          </button>

          <p className="form-privacy">
            Your information will only be used to respond to your enquiry.
          </p>
        </form>
      </section>
    </div>
  );
}

export default Contact;