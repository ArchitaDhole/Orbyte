import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import "./BeforeAfter.css";

// Two versions of the same fictional clinic website, stacked exactly on top of each other
function OldSite() {
  return (
    <div className="ba-site ba-old">
      <div className="old-head">SUNRISE DENTAL CLINIC</div>
      <div className="old-nav">
        <u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Gallery</u> | <u>Contact Us</u>
      </div>
      <div className="old-banner">*** WELCOME TO OUR WEBSITE!!! CALL NOW FOR APPOINTMENT ***</div>
      <div className="old-body">
        <div className="old-side">
          <b>Quick Links</b>
          <u>Our Doctors</u>
          <u>Timings</u>
          <u>Treatments</u>
          <u>Photo Gallery</u>
          <u>Feedback</u>
        </div>
        <div className="old-main">
          <b>About Our Clinic</b>
          <p>
            We are a dental clinic providing all types of dental treatment. We have
            many years of experience. We provide root canal, cleaning, braces,
            implants, whitening and much more. Please contact us for more details.
          </p>
          <div className="old-images">
            <span>image</span>
            <span>image</span>
          </div>
          <span className="old-button">Click Here</span>
        </div>
      </div>
      <div className="old-foot">Best viewed in 1024 x 768 resolution</div>
    </div>
  );
}

function NewSite() {
  return (
    <div className="ba-site ba-new">
      <div className="new-nav">
        <b>Sunrise<i>.</i></b>
        <span className="new-links">
          <span>Treatments</span>
          <span>Our Team</span>
          <span>Visit Us</span>
        </span>
        <span className="new-pill">Book a visit</span>
      </div>
      <div className="new-hero">
        <div>
          <span className="new-kicker">FAMILY DENTAL CARE</span>
          <strong>
            A calmer way to care for your <em>smile.</em>
          </strong>
          <p>Gentle treatment, clear advice and appointments that fit your day.</p>
          <span className="new-pill">Book an appointment</span>
          <span className="new-link">View treatments →</span>
        </div>
        <div className="new-art">
          <span className="new-sun" />
          <span className="new-note">
            <b>Next step</b>
            Choose a time online
          </span>
        </div>
      </div>
      <div className="new-cards">
        {["Check-ups", "Whitening", "Braces"].map((name, i) => (
          <div key={name}>
            <span>0{i + 1}</span>
            <b>{name}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const frame = useRef(null);
  const hint = useRef(null);
  const inView = useInView(frame, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();

  // One gentle sweep the first time it appears, to show that it can be dragged
  useEffect(() => {
    if (!inView || reducedMotion) return;
    hint.current = animate(50, [50, 72, 28, 50], {
      duration: 2.4,
      ease: "easeInOut",
      onUpdate: setPosition,
    });
    return () => hint.current.stop();
  }, [inView, reducedMotion]);

  const moveTo = (value) => {
    hint.current?.stop();
    setPosition(Math.min(100, Math.max(0, value)));
  };

  const follow = (e) => {
    const box = frame.current.getBoundingClientRect();
    moveTo(((e.clientX - box.left) / box.width) * 100);
  };

  const handleKey = (e) => {
    const next = {
      ArrowLeft: position - 5,
      ArrowRight: position + 5,
      Home: 0,
      End: 100,
    }[e.key];

    if (next === undefined) return;
    e.preventDefault();
    moveTo(next);
  };

  return (
    <div className="ba">
      <div
        className="ba-frame"
        ref={frame}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          follow(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) follow(e);
        }}
      >
        <div className="ba-layer" aria-hidden="true">
          <OldSite />
        </div>
        <div
          className="ba-layer"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          aria-hidden="true"
        >
          <NewSite />
        </div>

        <span className="ba-label ba-label-before" style={{ opacity: position > 14 ? 1 : 0 }}>
          Before
        </span>
        <span className="ba-label ba-label-after" style={{ opacity: position < 86 ? 1 : 0 }}>
          After
        </span>

        <div className="ba-divider" style={{ left: `${position}%` }}>
          <button
            type="button"
            className="ba-handle"
            role="slider"
            aria-label="Compare the old and redesigned website"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKey}
          >
            <ChevronsLeftRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default BeforeAfter;
