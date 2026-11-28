import { useState } from "react";
import { contenuti } from "../data/site";
import {
  eventiDaSvolgere,
  LightboxImmagine,
  oggiIso,
  SchedaAnteprima,
  type ElementoGalleria,
} from "./Galleria";

export function ElencoEventi({ soloFuturi = false }: { soloFuturi?: boolean }) {
  const [selezionato, setSelezionato] = useState<ElementoGalleria | null>(null);
  const oggi = oggiIso();

  const lista = soloFuturi
    ? eventiDaSvolgere(contenuti.volantini, oggi)
    : [
        ...eventiDaSvolgere(contenuti.volantini, oggi),
        ...contenuti.volantini
          .filter((e) => Boolean(e.data && e.data < oggi))
          .sort((a, b) => (b.data ?? "").localeCompare(a.data ?? "")),
      ];

  if (!lista.length) {
    return (
      <p className="border-2 border-dashed border-ink/60 bg-carta px-6 py-8 font-display text-[1.3rem]">
        {soloFuturi ? "Nessun evento in programma al momento." : "Nessun evento disponibile."}
      </p>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((e, i) => {
          const passato = Boolean(e.data && e.data < oggi);
          return (
            <li key={`${e.file}-${i}`} className="flex">
              <div className="w-full">
                <SchedaAnteprima
                  titolo={e.titolo}
                  file={e.file}
                  data={e.data}
                  badge={passato ? "Concluso" : undefined}
                  onApri={setSelezionato}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <LightboxImmagine elemento={selezionato} onChiudi={() => setSelezionato(null)} />
    </>
  );
}
