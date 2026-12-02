import { useEffect, useRef, type ComponentType } from "react";
import { Layout } from "./components/Layout";
import { registraVisita } from "./lib/analytics";
import { usePath, vaiAlTitolo } from "./lib/router";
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

const pagine: Record<string, { titolo: string; Vista: ComponentType }> = {
  "/": { titolo: "", Vista: Home },
  "/orari-celebrazioni": { titolo: "Orario delle celebrazioni", Vista: Orari },
  "/orari-messe": { titolo: "Orario delle celebrazioni", Vista: Orari },
  "/avvisi": { titolo: "Avvisi", Vista: Avvisi },
  "/eventi": { titolo: "Eventi", Vista: Eventi },
  "/volantini": { titolo: "Eventi", Vista: Eventi },
  "/grande-presepe": { titolo: "Grande Presepe", Vista: GrandePresepe },
  "/sagra-del-crocifisso": { titolo: "Sagra del Crocifisso", Vista: SagraCrocifisso },
  "/santo-patrono": { titolo: "Santo Patrono", Vista: SantoPatrono },
  "/caritas": { titolo: "Caritas", Vista: Caritas },
  "/contatti": { titolo: "Contatti", Vista: Contatti },
  "/privacy": { titolo: "Privacy", Vista: Privacy },
};

export default function App() {
  const path = usePath();
  const pagina = pagine[path];
  const Vista = pagina?.Vista ?? NonTrovata;
  const titolo = pagina?.titolo ?? "Pagina non trovata";
  const precedente = useRef(path);

  useEffect(() => {
    const titoloCompleto = `${titolo ? titolo + " · " : ""}Parrocchia di San Possidonio`;
    document.title = titoloCompleto;
    registraVisita(path, titoloCompleto);
    if (precedente.current !== path) {
      precedente.current = path;
      vaiAlTitolo();
    }
  }, [path, titolo]);

  return (
    <Layout>
      <div key={path} className={path === "/" ? "pagina-in" : "pagina-in pb-16 lg:pb-24"}>
        <Vista />
      </div>
    </Layout>
  );
}
