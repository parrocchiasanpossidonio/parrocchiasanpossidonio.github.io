import { useEffect, useState } from "react";
import { contenuti } from "../data/site";
import { eventiDaSvolgere, GrigliaPaginata, oggiIso, type ElementoGalleria } from "./Galleria";

const DATA_INIZIALE = typeof __BUILD_DATE__ === "string" && __BUILD_DATE__ ? __BUILD_DATE__ : oggiIso();

export function ElencoEventi({ soloFuturi = false }: { soloFuturi?: boolean }) {
  const [oggi, setOggi] = useState(DATA_INIZIALE);

  useEffect(() => {
    const reale = oggiIso();
    if (reale !== oggi) setOggi(reale);
  }, [oggi]);

  const lista: ElementoGalleria[] = soloFuturi
    ? eventiDaSvolgere(contenuti.volantini, oggi)
    : [
        ...eventiDaSvolgere(contenuti.volantini, oggi),
        ...contenuti.volantini
          .filter((e) => Boolean(e.data && e.data < oggi))
          .sort((a, b) => (b.data ?? "").localeCompare(a.data ?? ""))
          .map((e) => ({ ...e, badge: "Concluso" })),
      ];

  return (
    <GrigliaPaginata
      elementi={lista}
      vuoto={soloFuturi ? "Nessun evento in programma al momento." : "Nessun evento disponibile."}
    />
  );
}
