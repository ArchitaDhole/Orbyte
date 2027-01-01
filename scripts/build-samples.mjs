// Builds each app in sample_websites/ into public/demos/<name>/ so the portfolio can link to it.
// Run after editing a sample: npm run build:samples
import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const samples = {
  "aurelia-hotel": "Aurelia Grand Hotel",
  "clarity-clinic": "Clarity Clinic",
  "flowsync": "FlowSync",
  "nexora-studio": "Nexora Studio",
  "olive-ember": "Olive & Ember",
  "saffron-sage": "Saffron & Sage",
};

// Same "back to portfolio" bar as the other demos, self-styled so it cannot clash with the app
const link = "color:#fff;text-decoration:none;padding:7px 13px;border-radius:30px;white-space:nowrap";
const bar = `<div style="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:9999;display:flex;gap:8px;width:max-content;max-width:calc(100% - 20px);padding:7px;border-radius:40px;background:#211c19;font:600 12px/1.3 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3)"><a href="/portfolio" style="${link}">&larr; Portfolio</a><a href="/contact" style="${link};background:#9f201c">Get a site like this</a></div>`;

for (const [name, title] of Object.entries(samples)) {
  const cwd = `sample_websites/${name}`;
  const out = `public/demos/${name}`;
  if (!existsSync(`${cwd}/node_modules`)) execSync("npm ci", { cwd, stdio: "inherit" });
  execSync(`npm run build -- --base=/demos/${name}/ --outDir=../../${out} --emptyOutDir`, { cwd, stdio: "inherit" });

  const html = readFileSync(`${out}/index.html`, "utf8")
    .replace(/<title>.*<\/title>/, `<title>${title} | Concept demo by Orbyte</title>`)
    .replace(/<meta charset[^>]*>/i, (tag) => `${tag}\n    <meta name="robots" content="noindex, follow" />`)
    .replace("</body>", `${bar}\n  </body>`);
  writeFileSync(`${out}/index.html`, html);
}
