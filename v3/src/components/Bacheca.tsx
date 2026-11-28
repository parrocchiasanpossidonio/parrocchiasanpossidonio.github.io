import { useState } from "react";
import { contenuti } from "../data/site";
import { Link } from "../lib/router";
import { IconaFreccia } from "./Icone";
import { LightboxImmagine, ordinaAvvisi, SchedaAnteprima, type ElementoGalleria } from "./Galleria";

export function AvvisoSettimana() {
  const [selezionato, setSelezionato] = useState<ElementoGalleria | null>(null);
  const avvisi = ordinaAvvisi(contenuti.avvisi);
  const ultimo = avvisi[0];

  if (!ultimo) {
    return (
      <div className="border-2 border-dashed border-ink/60 bg-carta px-6 py-8">
        <p className="font-display text-[1.3rem]">Nessun avviso pubblicato al momento.</p>
        <p className="mt-2 text-ink-2">Appena disponibile, l'avviso della settimana sarà visibile qui.</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <SchedaAnteprima
          titolo={ultimo.titolo}
          file={ultimo.file}
          data={ultimo.data}
          testo={ultimo.testo}
          grande
          onApri={setSelezionato}
        />
        <div>
          <Link to="/avvisi" className="btn btn-chiaro">
            Vedi gli avvisi precedenti
            <IconaFreccia className="size-5" />
          </Link>
        </div>
      </div>
      <LightboxImmagine elemento={selezionato} onChiudi={() => setSelezionato(null)} />
    </>
  );
}

export function ElencoAvvisi() {
  const [selezionato, setSelezionato] = useState<ElementoGalleria | null>(null);
  const elenco = ordinaAvvisi(contenuti.avvisi);

  if (!elenco.length) {
    return (
      <p className="border-2 border-dashed border-ink/60 px-6 py-8 font-display text-[1.3rem]">
        Nessun avviso disponibile.
      </p>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {elenco.map((a, i) => (
          <li key={a.file ?? `${a.titolo}-${i}`} className="flex">
            <div className="w-full">
              <SchedaAnteprima
                titolo={a.titolo}
                file={a.file}
                data={a.data}
                testo={a.testo}
                onApri={setSelezionato}
              />
            </div>
          </li>
        ))}
      </ul>
      <LightboxImmagine elemento={selezionato} onChiudi={() => setSelezionato(null)} />
    </>
  );
}
