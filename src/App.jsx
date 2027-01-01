import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from "react";
import { LazyMotion } from "framer-motion";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";

import { getSeo } from "./seo";

// Page styles are all loaded up front, in this order, because some pages share rules.
// Only the JavaScript is split.
import "./components/LaunchProcess.css";
import "./pages/Home.css";
import "./pages/Portfolio.css";
import "./App.css";

// Loaded only when needed
const Services = lazy(() => import("./pages/Services"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Pricing = lazy(() => import("./pages/Pricing"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

const loadMotionFeatures = () => import("./motionFeatures").then((module) => module.default);

// Keep the title, meta tags and structured data in step with the page
function PageMeta() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const { title, tags, jsonLd } = getSeo(pathname, hash === "#dashboard");
    document.title = title;
    document.head.querySelectorAll("[data-seo]").forEach((node) => node.remove());

    const add = (tag, attributes, text) => {
      const node = document.createElement(tag);
      node.setAttribute("data-seo", "");
      Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
      if (text) node.textContent = text;
      document.head.appendChild(node);
    };

    tags.forEach(([tag, attributes]) => add(tag, attributes));
    if (jsonLd) add("script", { type: "application/ld+json" }, JSON.stringify(jsonLd));
  }, [pathname, hash]);

  return null;
}

// Start every navigation at the top of the page
function ScrollToTop() {
  const { key } = useLocation();
  const previous = useRef(key);

  useLayoutEffect(() => {
    // Leave the first load alone: the visitor may already be scrolling the prerendered page
    if (previous.current === key) return;
    previous.current = key;

    // "instant" overrides the smooth scrolling set in index.css
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key]);

  return null;
}

function Site() {
  const { pathname, hash } = useLocation();

  // The dashboard replaces the whole public site, including Navbar and Footer
  if (hash === "#dashboard") {
    return (
      <Suspense fallback={<main />}>
        <Dashboard />
      </Suspense>
    );
  }

  // Old admin address
  if (pathname.replace(/\/+$/, "") === "/admin") {
    return <Navigate to={{ pathname: "/", hash: "#dashboard" }} replace />;
  }

  return (
    <>
      <Navbar />

      <main>
        <LazyMotion features={loadMotionFeatures} strict>
          <Suspense fallback={<div className="page route-loading" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </LazyMotion>
      </main>

      <Footer />
    </>
  );
}

// Everything inside the router, shared with the build-time renderer
export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <PageMeta />
      <Site />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
