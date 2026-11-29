import { contenuti } from "../data/site";
import { eventiDaSvolgere, GrigliaPaginata, oggiIso, type ElementoGalleria } from "./Galleria";

export function ElencoEventi({ soloFuturi = false }: { soloFuturi?: boolean }) {
  const oggi = oggiIso();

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
