import { useEffect, useRef, type ComponentType } from "react";
import { Layout } from "./components/Layout";
import { getRouteSeo, SITE_URL } from "./data/seo";
import { registraVisita } from "./lib/analytics";
import { navigate, RouterProvider, usePath, vaiAlTitolo } from "./lib/router";
import Avvisi from "./pages/Avvisi";
import Caritas from "./pages/Caritas";
import Contatti from "./pages/Contatti";
import Eventi from "./pages/Eventi";
import GrandePresepe from "./pages/GrandePresepe";
import Home from "./pages/Home";
import NonTrovata from "./pages/NonTrovata";
import Orari from "./pages/Orari";
import Privacy from "./pages/Privacy";
import SagraCrocifisso from "./pages/SagraCrocifisso";
import SantoPatrono from "./pages/SantoPatrono";

const pagine: Record<string, ComponentType> = {
  "/": Home,
  "/orari-celebrazioni": Orari,
  "/orari-messe": Orari,
  "/avvisi": Avvisi,
  "/eventi": Eventi,
  "/volantini": Eventi,
  "/grande-presepe": GrandePresepe,
  "/sagra-del-crocifisso": SagraCrocifisso,
  "/santo-patrono": SantoPatrono,
  "/caritas": Caritas,
  "/contatti": Contatti,
  "/privacy": Privacy,
};

function aggiornaMetaTag(selettore: string, attributo: "content" | "href", valore: string) {
  document.head.querySelector(selettore)?.setAttribute(attributo, valore);
}

function AppContenuto() {
  const path = usePath();
  const Vista = pagine[path] ?? NonTrovata;
  const seo = getRouteSeo(path);
  const precedente = useRef(path);

  useEffect(() => {
    // Migra eventuali vecchi link ad hash (#/percorso) a percorsi reali.
    if (window.location.pathname === "/" && window.location.hash.startsWith("#/")) {
      navigate(path, { replace: true });
    }

    document.title = seo.title;
    aggiornaMetaTag('meta[name="description"]', "content", seo.description);
    aggiornaMetaTag('meta[name="robots"]', "content", seo.robots);
    aggiornaMetaTag('link[rel="canonical"]', "href", `${SITE_URL}${seo.canonicalPath}`);
    aggiornaMetaTag('meta[property="og:title"]', "content", seo.title);
    aggiornaMetaTag('meta[property="og:description"]', "content", seo.description);
    aggiornaMetaTag('meta[property="og:url"]', "content", `${SITE_URL}${seo.canonicalPath}`);
    aggiornaMetaTag('meta[name="twitter:title"]', "content", seo.title);
    aggiornaMetaTag('meta[name="twitter:description"]', "content", seo.description);

    registraVisita(path, seo.title);
    if (precedente.current !== path) {
      precedente.current = path;
      vaiAlTitolo();
    }
  }, [path, seo]);

  return (
    <Layout>
      <div key={path} className={path === "/" ? "pagina-in" : "pagina-in pb-16 lg:pb-24"}>
        <Vista />
      </div>
    </Layout>
  );
}

export default function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <RouterProvider ssrPath={ssrPath}>
      <AppContenuto />
    </RouterProvider>
  );
}
