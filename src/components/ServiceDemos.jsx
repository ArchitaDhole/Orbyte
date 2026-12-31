// A small hands-on demo for each service on the Services page
import { useEffect, useState } from "react";
import { Check, Globe, Lock, ShoppingBag, X } from "lucide-react";
import BeforeAfter from "./BeforeAfter";
import "./ServiceDemos.css";

// Row of choice buttons used by several demos
function Choices({ label, options, value, onChange }) {
  return (
    <div className="sd-choices" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// Browser window that the mini websites sit in
function Window({ address, children }) {
  return (
    <div className="sd-window">
      <div className="sd-bar">
        <i />
        <i />
        <i />
        <span>{address}</span>
      </div>
      <div className="sd-screen">{children}</div>
    </div>
  );
}

const colours = { Crimson: "#9f201c", Forest: "#27604a", Ocean: "#1f5a86", Plum: "#6d3a72" };

function DesignDemo() {
  const [stage, setStage] = useState("Sketch");
  const [colour, setColour] = useState("Crimson");

  return (
    <>
      <Choices label="Design stage" options={["Sketch", "Layout", "Final design"]} value={stage} onChange={setStage} />
      <Window address="yourbrand.com">
        <div
          className={`sd-design sd-design-${stage.split(" ")[0].toLowerCase()}`}
          style={{ "--brand": colours[colour] }}
        >
          <div className="sd-d-nav">
            <b>Bloom Bakery</b>
            <span>Menu</span>
            <span>Order</span>
          </div>
          <div className="sd-d-hero">
            <div>
              <strong>Fresh bread, every morning.</strong>
              <p>Baked in small batches.</p>
              <em>Order today</em>
            </div>
            <i />
          </div>
          <div className="sd-d-cards">
            <i />
            <i />
            <i />
          </div>
        </div>
      </Window>
      <div className="sd-swatches" role="group" aria-label="Brand colour">
        <small>Try your brand colour</small>
        {Object.entries(colours).map(([name, value]) => (
          <button
            type="button"
            key={name}
            aria-label={name}
            aria-pressed={colour === name}
            style={{ background: value }}
            onClick={() => {
              setColour(name);
              setStage("Final design");
            }}
          />
        ))}
      </div>
    </>
  );
}

const parts = [
  { name: "Header", code: '<header>Menu</header>' },
  { name: "Headline", code: "<h1>Hello!</h1>" },
  { name: "Button", code: "<button>Book</button>" },
  { name: "Gallery", code: "<Gallery photos={3} />" },
];

function CodeDemo() {
  const [added, setAdded] = useState(["Header"]);
  const has = (name) => added.includes(name);
  const toggle = (name) =>
    setAdded(has(name) ? added.filter((item) => item !== name) : [...added, name]);

  return (
    <>
      <p className="sd-hint">Tap a line of code to add or remove it from the page.</p>
      <div className="sd-split">
        <div className="sd-code">
          {parts.map((part) => (
            <button type="button" key={part.name} aria-pressed={has(part.name)} onClick={() => toggle(part.name)}>
              <code>{part.code}</code>
            </button>
          ))}
        </div>
        <Window address="preview">
          <div className="sd-built">
            {has("Header") && <div className="sd-b-header sd-pop">Menu</div>}
            {has("Headline") && <div className="sd-b-title sd-pop">Hello!</div>}
            {has("Button") && <div className="sd-b-button sd-pop">Book</div>}
            {has("Gallery") && (
              <div className="sd-b-gallery sd-pop">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
        </Window>
      </div>
    </>
  );
}

const devices = [
  { label: "Phone", width: 36 },
  { label: "Tablet", width: 66 },
  { label: "Desktop", width: 100 },
];

function ResponsiveDemo() {
  const [width, setWidth] = useState(100);

  return (
    <>
      <label className="sd-range">
        <span>Drag to resize the screen</span>
        <input type="range" min="36" max="100" value={width} onChange={(e) => setWidth(+e.target.value)} />
      </label>
      <div className="sd-choices">
        {devices.map((device) => (
          <button type="button" key={device.label} aria-pressed={width === device.width} onClick={() => setWidth(device.width)}>
            {device.label}
          </button>
        ))}
      </div>
      <div className="sd-resize" style={{ width: `${width}%` }}>
        <Window address="same website">
          <div className="sd-fluid">
            <div className="sd-f-nav">
              <b>Studio</b>
              <span className="sd-f-links">Work · About · Contact</span>
              <span className="sd-f-menu">☰</span>
            </div>
            <div className="sd-f-hero">One website, every screen.</div>
            <div className="sd-f-grid">
              <i />
              <i />
              <i />
            </div>
          </div>
        </Window>
      </div>
    </>
  );
}

const pages = {
  Home: ["Sharma & Co.", "Accountants for small businesses since 2012."],
  Services: ["What we do", "Bookkeeping · Tax filing · Payroll · Company registration"],
  Team: ["Who you will meet", "Three partners and a friendly support desk."],
  Contact: ["Visit or call", "MG Road, Pune · Monday to Saturday · 10 to 6"],
};

function BusinessDemo() {
  const [page, setPage] = useState("Home");

  return (
    <>
      <p className="sd-hint">Click through the pages a visitor would use.</p>
      <Window address={`sharmaandco.com/${page === "Home" ? "" : page.toLowerCase()}`}>
        <div className="sd-company">
          <Choices label="Website pages" options={Object.keys(pages)} value={page} onChange={setPage} />
          <div className="sd-pop" key={page}>
            <strong>{pages[page][0]}</strong>
            <p>{pages[page][1]}</p>
          </div>
        </div>
      </Window>
    </>
  );
}

const products = [
  { name: "Candle", price: 450, emoji: "🕯️" },
  { name: "Mug", price: 320, emoji: "☕" },
  { name: "Plant", price: 600, emoji: "🪴" },
];

function ShopDemo() {
  const [cart, setCart] = useState([]);
  const [ordered, setOrdered] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <p className="sd-hint">Add something to the bag, then check out.</p>
      <Window address="yourshop.com">
        <div className="sd-shop">
          <div className="sd-products">
            {products.map((product) => (
              <button
                type="button"
                key={product.name}
                onClick={() => {
                  setCart([...cart, product]);
                  setOrdered(false);
                }}
              >
                <span aria-hidden="true">{product.emoji}</span>
                {product.name}
                <small>₹{product.price} · Add +</small>
              </button>
            ))}
          </div>
          <div className="sd-cart" role="status">
            <ShoppingBag size={18} />
            {ordered ? (
              <b>Order placed! (demo)</b>
            ) : (
              <b>
                {cart.length} {cart.length === 1 ? "item" : "items"} · ₹{total}
              </b>
            )}
            <button
              type="button"
              disabled={!cart.length}
              onClick={() => {
                setCart([]);
                setOrdered(true);
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      </Window>
    </>
  );
}

const works = [
  { title: "Wedding shoot", type: "Photos", colour: "#d8a48f" },
  { title: "Cafe logo", type: "Design", colour: "#8aa890" },
  { title: "City at night", type: "Photos", colour: "#56648c" },
  { title: "Book cover", type: "Design", colour: "#c9a14a" },
  { title: "Portraits", type: "Photos", colour: "#a8707c" },
  { title: "Poster series", type: "Design", colour: "#5f8f9c" },
];

function PortfolioDemo() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);

  return (
    <>
      <Choices label="Filter work" options={["All", "Photos", "Design"]} value={filter} onChange={setFilter} />
      <Window address="yourname.com/work">
        <div className="sd-gallery">
          {works
            .filter((work) => filter === "All" || work.type === filter)
            .map((work) => (
              <button type="button" className="sd-pop" key={work.title} style={{ background: work.colour }} onClick={() => setOpen(work)}>
                {work.title}
              </button>
            ))}
          {open && (
            <button type="button" className="sd-lightbox sd-pop" onClick={() => setOpen(null)}>
              <span style={{ background: open.colour }} />
              <b>{open.title}</b>
              <small>
                <X size={13} /> Close
              </small>
            </button>
          )}
        </div>
      </Window>
    </>
  );
}

function LandingDemo() {
  const [view, setView] = useState("Ordinary page");
  const [joined, setJoined] = useState(false);
  const focused = view === "Landing page";

  return (
    <>
      <Choices label="Page type" options={["Ordinary page", "Landing page"]} value={view} onChange={setView} />
      <Window address="yogaweekend.com">
        {focused ? (
          <div className="sd-landing sd-pop">
            <small>2 DAYS · LONAVALA · 20 SEATS</small>
            <strong>A weekend to breathe again.</strong>
            <button type="button" onClick={() => setJoined(true)}>
              {joined ? "Seat saved! (demo)" : "Save my seat"}
            </button>
          </div>
        ) : (
          <div className="sd-cluttered sd-pop" aria-label="A busy page with many competing links">
            {["Home", "About", "Blog", "Shop", "Gallery", "Careers", "News", "FAQ", "Offers!", "Read more", "Subscribe", "Events", "Follow us", "Download", "Yoga weekend?", "Partners"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
      </Window>
      <p className="sd-hint">
        {focused ? "One message and one button: visitors know what to do." : "Too many choices, and the offer gets lost."}
      </p>
    </>
  );
}

function RedesignDemo() {
  return (
    <>
      <p className="sd-hint">Drag the handle: the same clinic, before and after.</p>
      <BeforeAfter />
    </>
  );
}

function DomainDemo() {
  const [name, setName] = useState("");
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, "") || "yourbusiness";
  const steps = [
    ["Visitor", "types your address"],
    ["Domain", `${slug}.com`],
    ["Hosting", "stores your files"],
    ["Website", "appears on screen"],
  ];

  return (
    <>
      <label className="sd-field">
        <span>Type your business name</span>
        <input value={name} maxLength={30} placeholder="e.g. Green Leaf Cafe" onChange={(e) => setName(e.target.value)} />
      </label>
      <div className="sd-address">
        <Lock size={15} /> https://www.<b>{slug}</b>.com
      </div>
      <ol className="sd-route">
        {steps.map(([title, text]) => (
          <li key={title}>
            <b>{title}</b>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <p className="sd-hint">An example address. Whether a name is free is checked during setup.</p>
    </>
  );
}

const rivals = ["City Dental Care", "Smile Point Clinic", "Dentist Near Me Directory"];

function SeoDemo() {
  const [view, setView] = useState("Before SEO");
  const done = view === "After SEO";
  const mine = {
    title: done ? "Sunrise Dental Clinic, Pune | Gentle Family Dentist" : "Home",
    text: done ? "Check-ups, braces and whitening in Kothrud. Book a visit online." : "Welcome to our website. Click here for more.",
    mine: true,
  };
  const others = rivals.map((title) => ({ title, text: "Another listing in the results." }));
  const results = done ? [mine, ...others] : [...others, mine];

  return (
    <>
      <Choices label="Search result" options={["Before SEO", "After SEO"]} value={view} onChange={setView} />
      <div className="sd-search">
        <div className="sd-query">
          <Globe size={15} /> dentist in pune
        </div>
        {results.map((result) => (
          <div key={result.title} className={result.mine ? "sd-result mine" : "sd-result"}>
            <b>{result.title}</b>
            <span>{result.text}</span>
          </div>
        ))}
      </div>
      <p className="sd-hint">An illustration. No one can promise a ranking, but clear pages are easier to find.</p>
    </>
  );
}

const checks = ["Run final tests", "Build the website", "Upload to the server", "Connect your domain", "Switch on secure HTTPS"];

function DeployDemo() {
  // -1 means not started yet
  const [done, setDone] = useState(-1);
  const running = done >= 0 && done < checks.length;
  const live = done === checks.length;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setDone(done + 1), 650);
    return () => clearTimeout(timer);
  }, [done, running]);

  return (
    <div className="sd-deploy">
      <ul>
        {checks.map((check, i) => (
          <li key={check} className={i < done ? "done" : i === done ? "busy" : ""}>
            <i>{i < done && <Check size={13} />}</i>
            {check}
          </li>
        ))}
      </ul>
      <div className="sd-progress">
        <i style={{ width: `${(Math.max(0, done) / checks.length) * 100}%` }} />
      </div>
      <button type="button" className="sd-action" disabled={running} onClick={() => setDone(0)}>
        {live ? "Launch again" : running ? "Launching…" : "🚀 Launch website"}
      </button>
      <p className="sd-hint" role="status">
        {live ? "Your website is live! (demo)" : "Press launch to see the steps we handle."}
      </p>
    </div>
  );
}

const issues = ["Old price on the menu page", "Contact form not sending", "Photos loading slowly", "Security update waiting"];

function CareDemo() {
  const [fixed, setFixed] = useState([]);
  const health = 40 + fixed.length * 15;

  return (
    <div className="sd-care">
      <div className="sd-health">
        <span>Website health</span>
        <b>{health}%</b>
      </div>
      <div className="sd-progress">
        <i style={{ width: `${health}%` }} />
      </div>
      <ul>
        {issues.map((issue) => {
          const ok = fixed.includes(issue);
          return (
            <li key={issue} className={ok ? "done" : ""}>
              <span>{issue}</span>
              <button type="button" disabled={ok} onClick={() => setFixed([...fixed, issue])}>
                {ok ? "Fixed" : "Fix"}
              </button>
            </li>
          );
        })}
      </ul>
      {fixed.length === issues.length && (
        <button type="button" className="sd-action sd-pop" onClick={() => setFixed([])}>
          All healthy. Start again
        </button>
      )}
    </div>
  );
}

// Same order as the services list on the page
const demos = [
  DesignDemo,
  CodeDemo,
  ResponsiveDemo,
  BusinessDemo,
  ShopDemo,
  PortfolioDemo,
  LandingDemo,
  RedesignDemo,
  DomainDemo,
  SeoDemo,
  DeployDemo,
  CareDemo,
];

function ServiceDemo({ index }) {
  const Demo = demos[index];
  return <Demo />;
}

export default ServiceDemo;
