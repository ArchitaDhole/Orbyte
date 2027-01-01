import { Suspense, lazy, useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";

import { getSeo } from "./seo";
import "./App.css";

// Loaded only when needed
const Services = lazy(() => import("./pages/Services"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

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

  useLayoutEffect(() => {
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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Suspense fallback={<div className="page route-loading" />}><Services /></Suspense>} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMeta />
      <Site />
    </BrowserRouter>
  );
}

export default App;
