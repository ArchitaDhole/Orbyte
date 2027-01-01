// Single source of truth for page metadata.
// Used by the app in the browser and by vite.config.js at build time.

export const SITE_URL = "https://orbyte.architaa.com";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const ORG_ID = `${SITE_URL}/#organization`;

export const pages = {
  "/": {
    name: "Home",
    title: "Orbyte | Website Design Services & Business Websites",
    description:
      "Orbyte offers website design services, business website development and responsive website design for businesses, professionals and startups.",
  },
  "/services": {
    name: "Services",
    title: "Website Design Services & Development | Orbyte",
    description:
      "Business website development, portfolio website development, responsive website design, e-commerce, redesign, SEO and maintenance from Orbyte.",
  },
  "/portfolio": {
    name: "Our Work",
    title: "Website Portfolio & Client Projects | Orbyte",
    description:
      "See Orbyte's client work, including Vedansh Kitchen, and website design concepts for healthcare, restaurants, education, real estate and more.",
  },
  "/pricing": {
    name: "Pricing",
    title: "Affordable Website Development Pricing | Orbyte",
    description:
      "Affordable website development scoped to your needs. See how Orbyte prices landing pages, business websites, online stores and custom projects.",
  },
  "/about": {
    name: "About",
    title: "About Orbyte | Website Design & Development Studio",
    description:
      "Meet Orbyte: our approach to website design and development, and the values behind how we work with businesses and professionals.",
  },
  "/contact": {
    name: "Contact",
    title: "Contact Orbyte | Start Your Website Project",
    description:
      "Tell Orbyte about your business website, portfolio website or online store and send a project enquiry.",
  },
};

const serviceNames = [
  "Website Design Services",
  "Business Website Development",
  "Portfolio Website Development",
  "Responsive Website Design",
  "E-commerce Website Development",
  "Website Redesign",
  "Website Maintenance",
];

const absolute = (path) => `${SITE_URL}${path}`;

function jsonLd(path) {
  const graph = [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Orbyte",
      url: absolute("/"),
      logo: absolute("/brand/logo.png"),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Orbyte",
      url: absolute("/"),
      publisher: { "@id": ORG_ID },
    },
  ];

  if (path === "/services") {
    graph.push(
      ...serviceNames.map((name) => ({
        "@type": "Service",
        name,
        serviceType: name,
        url: absolute(path),
        provider: { "@id": ORG_ID },
      })),
    );
  }

  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: ["/", path].map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: pages[item].name,
        item: absolute(item),
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

// Everything that belongs in <head> for a path, as [tag, attributes] pairs
export function getSeo(pathname, isDashboard = false) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = !isDashboard && pages[path];

  if (!page) {
    return {
      title: isDashboard ? "Dashboard | Orbyte" : "Page not found | Orbyte",
      tags: [["meta", { name: "robots", content: "noindex, nofollow" }]],
    };
  }

  const { title, description } = page;
  const url = absolute(path);
  const meta = (key, name, content) => ["meta", { [key]: name, content }];

  return {
    title,
    tags: [
      meta("name", "description", description),
      meta("name", "robots", "index, follow"),
      ["link", { rel: "canonical", href: url }],
      meta("property", "og:type", "website"),
      meta("property", "og:site_name", "Orbyte"),
      meta("property", "og:title", title),
      meta("property", "og:description", description),
      meta("property", "og:url", url),
      meta("property", "og:image", OG_IMAGE),
      meta("property", "og:image:width", "1200"),
      meta("property", "og:image:height", "630"),
      meta("property", "og:image:alt", "Orbyte website design and development"),
      meta("name", "twitter:card", "summary_large_image"),
      meta("name", "twitter:title", title),
      meta("name", "twitter:description", description),
      meta("name", "twitter:image", OG_IMAGE),
    ],
    jsonLd: jsonLd(path),
  };
}
