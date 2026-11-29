import type { ReactNode } from "react";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { IconaFreccia } from "./Icone";

/* ------------------------------------------------------------------ Intestazione di pagina */

export function Intestazione({
  sezione,
  titolo,
  children,
}: {
  sezione: string;
  titolo: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="contenitore pb-9 pt-9 md:pt-12 lg:pb-12 lg:pt-16">
      <p className="rubrica flex items-center gap-3">
        <span aria-hidden="true" className="h-0.5 w-8 bg-minio-vivo" />
        <span>{sezione}</span>
      </p>
      <div className="mt-5 grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h1
          tabIndex={-1}
          className="text-[clamp(2.75rem,9vw,6.25rem)] leading-[0.94] tracking-[-0.035em] lg:col-span-7"
        >
          {titolo}
        </h1>
        {children ? <div className="lead max-w-[40ch] lg:col-span-5 lg:pb-2">{children}</div> : null}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ Sezione con colonna di margine
   Su desktop la rubrica e il titolo stanno a margine, come le glosse di un libro;
   su smartphone tutto rifluisce in un'unica colonna. */

export function Sezione({
  id,
  rubrica,
  titolo,
  nota,
  azione,
  children,
  className,
}: {
  id: string;
  rubrica?: string;
  titolo: ReactNode;
  nota?: ReactNode;
  azione?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn("contenitore py-8 lg:py-12", className)}>
      <div className="grid gap-x-10 gap-y-7 border-t-2 border-ink pt-6 lg:grid-cols-12 lg:pt-8">
        <div className="lg:col-span-4 xl:col-span-3">
          {rubrica ? <p className="rubrica">{rubrica}</p> : null}
          <h2 id={id} className="mt-2 text-[clamp(1.85rem,4vw,2.25rem)]">
            {titolo}
          </h2>
          {nota ? <div className="mt-3 max-w-[34ch] text-[0.975rem] leading-normal text-ink-2">{nota}</div> : null}
          {azione ? <div className="mt-3">{azione}</div> : null}
        </div>
        <div className="min-w-0 lg:col-span-8 xl:col-span-9">{children}</div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Piccoli elementi */

export function FrecciaLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn("freccia link", className)}>
      {children}
      <IconaFreccia className="size-5" />
    </Link>
  );
}

/** Filetto d'acqua: separatore decorativo ispirato alle «fonti» del borgo. */
export function Onda({ chiara = false, className }: { chiara?: boolean; className?: string }) {
  return <div aria-hidden="true" className={cn(chiara ? "onda-chiara" : "onda", className)} />;
}
