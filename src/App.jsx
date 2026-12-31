import { useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

import "./App.css";

// Browser tab title and search description for each page
const pageMeta = {
  "/": ["Orbyte | Website Design & Development Agency", "Orbyte designs and builds responsive websites for businesses, professionals and startups."],
  "/services": ["Services | Orbyte", "Website design, development, e-commerce, redesign, SEO, deployment and maintenance services."],
  "/portfolio": ["Our Work | Orbyte", "Website concepts across healthcare, restaurants, education, real estate, e-commerce and more."],
  "/pricing": ["Pricing | Orbyte", "How Orbyte scopes and prices website projects, with a proposal built around your needs."],
  "/about": ["About | Orbyte", "Meet the studio: our approach to design and development, and the values behind our work."],
  "/contact": ["Contact | Orbyte", "Tell us about your project and send a website enquiry to Orbyte."],
  "/admin": ["Admin | Orbyte", "Private enquiry dashboard."],
};

function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const [title, description] = pageMeta[path] || pageMeta["/"];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [pathname]);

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

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMeta />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;