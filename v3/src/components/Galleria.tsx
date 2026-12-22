import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Avviso, Evento } from "../data/site";
import { registraEvento } from "../lib/analytics";
import { cn } from "../utils/cn";
import { IconaChiudi, IconaDocumento, IconaEspandi } from "./Icone";

export type ElementoGalleria = {
  titolo: string;
  file?: string;
  data?: string;
  testo?: string;
  badge?: string;
};

export function risolviPercorsoRisorsa(file: string): string {
  if (/^(?:https?:|data:|blob:|\/)/i.test(file)) return encodeURI(file);
  const base = import.meta.env.BASE_URL || "/";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return encodeURI(`${prefix}${file}`);
}

export function isImmagine(file?: string): file is string {
  return Boolean(file && /\.(png|jpe?g|webp)$/i.test(file));
}

export function oggiIso(): string {
  const ora = new Date();
  const anno = ora.getFullYear();
  const mese = String(ora.getMonth() + 1).padStart(2, "0");
  const giorno = String(ora.getDate()).padStart(2, "0");
  return `${anno}-${mese}-${giorno}`;
}

/** Ordina gli avvisi dal più recente al più vecchio (mantenendo l'ordine relativo senza data). */
export function ordinaAvvisi(lista: Avviso[]): Avviso[] {
  return [...lista].sort((a, b) => {
    if (a.data && b.data) return b.data.localeCompare(a.data);
    if (a.data) return -1;
    if (b.data) return 1;
    return 0;
  });
}

/** Filtra gli eventi ancora da svolgere (data >= oggi o senza data) ordinandoli dal più vicino. */
export function eventiDaSvolgere(lista: Evento[], oggi = oggiIso()): Evento[] {
  return lista
    .filter((e) => !e.data || e.data >= oggi)
    .sort((a, b) => {
      if (a.data && b.data) return a.data.localeCompare(b.data);
      if (a.data) return -1;
      if (b.data) return 1;
      return 0;
    });
}

export function ImmagineDinamica({
  src,
  alt,
  className,
  cover = false,
}: {
  src: string;
  alt: string;
  className?: string;
  cover?: boolean;
}) {
  const [stato, setStato] = useState<"caricamento" | "pronta" | "errore">("caricamento");
  const imgRef = useRef<HTMLImageElement>(null);
  const url = risolviPercorsoRisorsa(src);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setStato(img.naturalWidth > 0 ? "pronta" : "errore");
    } else {
      setStato("caricamento");
    }
  }, [url]);

  if (stato === "errore") {
    return (
      <div className={cn("tratteggio flex items-center justify-center p-6 text-center text-sm text-ink-2", className)}>
        <span className="bg-carta px-3 py-1.5 font-bold">Immagine non disponibile</span>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-carta-2", stato === "caricamento" && "tratteggio", className)}>
      <img
        ref={imgRef}
        src={url}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setStato("pronta")}
        onError={() => setStato("errore")}
        className={cn(
          "h-full w-full",
          cover ? "object-cover" : "object-contain",
        )}
      />
    </div>
  );
}

function BadgeEspandi() {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-3.5 right-3.5 inline-flex items-center justify-center border-2 border-ink bg-carta p-2 text-ink shadow-[2px_2px_0_var(--color-ink)] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
    >
      <IconaEspandi className="size-4" />
    </span>
  );
}

export function SchedaAnteprima({
  titolo,
  file,
  data,
  testo,
  grande = false,
  badge,
  onApri,
}: {
  titolo: string;
  file?: string;
  data?: string;
  testo?: string;
  grande?: boolean;
  badge?: string;
  onApri: (elemento: ElementoGalleria) => void;
}) {
  if (isImmagine(file)) {
    return (
      <article className="group flex flex-col border-2 border-ink bg-carta shadow-[5px_5px_0_var(--color-carta-2)]">
        <button
          type="button"
          onClick={() => {
            registraEvento(`locandina:${file}`, titolo);
            onApri({ titolo, file, data, testo });
          }}
          className="flex flex-1 flex-col text-left focus-visible:outline-offset-[-4px]"
          aria-label={`Apri ${titolo}`}
        >
          <div className="relative w-full border-b-2 border-ink bg-carta-2 p-2">
            <ImmagineDinamica
              src={file}
              alt={titolo}
              className={cn("w-full", grande ? "h-[24rem] sm:h-[34rem]" : "aspect-[4/3]")}
            />
            <BadgeEspandi />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2 p-4 sm:p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {data ? (
                  <time className="rubrica" dateTime={data}>
                    {data}
                  </time>
                ) : null}
                {badge ? (
                  <span className="border border-ink/50 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink-2">
                    {badge}
                  </span>
                ) : null}
              </div>
              <h3 className={cn("mt-1.5 leading-snug", grande ? "text-[1.65rem] sm:text-[1.95rem]" : "text-[1.35rem]")}>
                {titolo}
              </h3>
              {testo ? <p className="mt-2 line-clamp-3 text-[0.95rem] text-ink-2">{testo}</p> : null}
            </div>
          </div>
        </button>
      </article>
    );
  }

  if (file) {
    return (
      <article className="flex flex-col justify-between border-2 border-ink bg-carta p-5 shadow-[5px_5px_0_var(--color-carta-2)]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {data ? (
              <time className="rubrica" dateTime={data}>
                {data}
              </time>
            ) : null}
            {badge ? (
              <span className="border border-ink/50 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink-2">
                {badge}
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-[1.4rem]">{titolo}</h3>
        </div>
        <a
          href={risolviPercorsoRisorsa(file)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => registraEvento(`documento:${file}`, titolo)}
          className="link mt-4 inline-flex min-h-11 items-center gap-2"
        >
          <IconaDocumento className="size-5 shrink-0" />
          Apri documento ↗
        </a>
      </article>
    );
  }

  return (
    <article className="border-2 border-ink bg-carta p-5 shadow-[5px_5px_0_var(--color-carta-2)]">
      {data ? (
        <time className="rubrica" dateTime={data}>
          {data}
        </time>
      ) : null}
      <h3 className={cn("mt-2", grande ? "text-[1.75rem]" : "text-[1.4rem]")}>{titolo}</h3>
      {testo ? <p className="mt-2 whitespace-pre-line">{testo}</p> : null}
    </article>
  );
}

export function LightboxImmagine({
  elemento,
  onChiudi,
}: {
  elemento: ElementoGalleria | null;
  onChiudi: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (elemento) {
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add("blocca-scorrimento");
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.classList.remove("blocca-scorrimento");
    }
    return () => {
      document.documentElement.classList.remove("blocca-scorrimento");
    };
  }, [elemento]);

  function clicFondo(evento: MouseEvent<HTMLDialogElement>) {
    if (evento.target === evento.currentTarget) onChiudi();
  }

  return (
    <dialog
      ref={ref}
      className="lightbox su-indaco"
      aria-labelledby="lightbox-titolo"
      onClose={onChiudi}
      onClick={clicFondo}
    >
      {elemento ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-carta/25 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              {elemento.data ? (
                <time className="rubrica block" dateTime={elemento.data}>
                  {elemento.data}
                </time>
              ) : null}
              <h2 id="lightbox-titolo" className="truncate font-display text-[1.25rem] font-medium text-carta sm:text-[1.5rem]">
                {elemento.titolo}
              </h2>
            </div>
            <button
              type="button"
              onClick={onChiudi}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 border-2 border-carta px-4 font-bold text-carta hover:bg-carta hover:text-ink"
            >
              <IconaChiudi className="size-5" />
              Chiudi
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-auto p-4 sm:p-8">
            {elemento.file ? (
              <img
                src={risolviPercorsoRisorsa(elemento.file)}
                alt={elemento.titolo}
                className="max-h-[78dvh] w-auto max-w-full border-2 border-carta/30 bg-carta object-contain"
              />
            ) : null}
            {elemento.testo ? (
              <p className="mt-4 max-w-[65ch] whitespace-pre-line text-center text-carta/90">{elemento.testo}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

const PASSO_PAGINA = 12;

export function GrigliaPaginata({
  elementi,
  vuoto,
  perPagina = PASSO_PAGINA,
}: {
  elementi: ElementoGalleria[];
  vuoto: string;
  perPagina?: number;
}) {
  const [visibili, setVisibili] = useState(perPagina);
  const [selezionato, setSelezionato] = useState<ElementoGalleria | null>(null);

  if (!elementi.length) {
    return (
      <p className="border-2 border-dashed border-ink/60 bg-carta px-6 py-8 font-display text-[1.3rem]">
        {vuoto}
      </p>
    );
  }

  const mostrati = elementi.slice(0, visibili);
  const restanti = elementi.length - mostrati.length;

  return (
    <>
      <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {mostrati.map((e, i) => (
          <li key={`${e.file ?? e.titolo}-${i}`} className="flex">
            <div className="w-full">
              <SchedaAnteprima
                titolo={e.titolo}
                file={e.file}
                data={e.data}
                testo={e.testo}
                badge={e.badge}
                onApri={setSelezionato}
              />
            </div>
          </li>
        ))}
      </ul>

      {restanti > 0 ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/25 pt-6">
          <p className="text-[0.95rem] text-ink-2">
            Visualizzati {mostrati.length} di {elementi.length}
          </p>
          <button
            type="button"
            onClick={() => setVisibili((n) => n + perPagina)}
            className="btn btn-chiaro"
          >
            Mostra altri ({Math.min(perPagina, restanti)})
          </button>
        </div>
      ) : null}

      <LightboxImmagine elemento={selezionato} onChiudi={() => setSelezionato(null)} />
    </>
  );
}

export type FotoGalleria =
  | string
  | {
      file: string;
      titolo?: string;
      descrizione?: string;
    };

export function GalleriaFoto({
  immagini,
  titoloSezione,
  vuoto = "Nessuna immagine disponibile al momento.",
}: {
  immagini: FotoGalleria[];
  titoloSezione: string;
  vuoto?: string;
}) {
  const [selezionato, setSelezionato] = useState<ElementoGalleria | null>(null);

  if (!immagini.length) {
    return (
      <p className="border-2 border-dashed border-ink/60 bg-carta px-6 py-8 font-display text-[1.25rem]">
        {vuoto}
      </p>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {immagini.map((item, i) => {
          const file = typeof item === "string" ? item : item.file;
          const titolo = typeof item === "object" && item.titolo?.trim() ? item.titolo.trim() : undefined;
          const descrizione = typeof item === "object" && item.descrizione?.trim() ? item.descrizione.trim() : undefined;
          const titoloLightbox = titolo ?? `${titoloSezione} — foto ${i + 1}`;
          const alt = titolo ?? descrizione ?? titoloLightbox;
          const haTesto = Boolean(titolo || descrizione);

          return (
            <li key={file} className="flex">
              <button
                type="button"
                onClick={() => setSelezionato({ titolo: titoloLightbox, file, testo: descrizione })}
                aria-label={`Ingrandisci ${alt}`}
                className="group flex w-full flex-col border-2 border-ink bg-carta text-left shadow-[4px_4px_0_var(--color-carta-2)] transition-transform hover:-translate-y-0.5"
              >
                <div className={cn("relative w-full bg-carta-2 p-1.5", haTesto && "border-b-2 border-ink")}>
                  <ImmagineDinamica src={file} alt={alt} cover className="aspect-[4/3] w-full" />
                  <BadgeEspandi />
                </div>
                {haTesto ? (
                  <div className="p-3.5">
                    {titolo ? <h3 className="font-display text-[1.15rem] font-medium leading-snug">{titolo}</h3> : null}
                    {descrizione ? (
                      <p className={cn("text-[0.9rem] leading-snug text-ink-2", titolo && "mt-1")}>{descrizione}</p>
                    ) : null}
                  </div>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
      <LightboxImmagine elemento={selezionato} onChiudi={() => setSelezionato(null)} />
    </>
  );
}
