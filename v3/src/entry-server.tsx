import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { buildJsonLd, getRouteSeo, NOT_FOUND_SEO, OG_IMAGE_URL, ROUTES_SEO, SITE_URL } from "./data/seo";

export { buildJsonLd, getRouteSeo, NOT_FOUND_SEO, OG_IMAGE_URL, ROUTES_SEO, SITE_URL };

export function renderRoute(path: string): string {
  return renderToString(
    <StrictMode>
      <App ssrPath={path} />
    </StrictMode>
  );
}
