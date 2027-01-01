// Used only at build time, to write each public page's HTML (see vite.config.js)
import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "./App";

export async function render(path) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
    // Keep all content inline; React would otherwise move large sections into hidden blocks
    { progressiveChunkSize: Infinity },
  );

  return new Response(prelude).text();
}
