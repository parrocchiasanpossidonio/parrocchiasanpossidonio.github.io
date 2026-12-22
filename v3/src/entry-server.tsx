import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { buildJsonLd, getRouteSeo, NOT_FOUND_SEO, OG_IMAGE_HEIGHT, OG_IMAGE_URL, OG_IMAGE_WIDTH, ROUTES_SEO, SITE_URL } from "./data/seo";

export { buildJsonLd, getRouteSeo, NOT_FOUND_SEO, OG_IMAGE_HEIGHT, OG_IMAGE_URL, OG_IMAGE_WIDTH, ROUTES_SEO, SITE_URL };

export function renderRoute(path: string): string {
  return renderToString(
    <StrictMode>
      <App ssrPath={path} />
    </StrictMode>
  );
}
