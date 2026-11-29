import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { identita, rotte } from "../data/site";
import { Link, usePath } from "../lib/router";
import { cn } from "../utils/cn";
import { IconaArco, IconaChiudi, IconaMenu } from "./Icone";
import { LogoParrocchiaO } from "./LogoParrocchia";
import { OrariCompatti } from "./Messe";
import { Onda } from "./ui";

/** Voci mostrate nell'intestazione: la privacy resta accessibile dal piè di pagina. */
const rotteHeader = rotte.filter((r) => r.path !== "/privacy");
const PRIORITARIE = ["/orari-celebrazioni", "/avvisi", "/eventi", "/contatti"];

export function Layout({ children }: { children: ReactNode }) {
  const path = usePath();
  const menu = useRef<HTMLDialogElement>(null);
  const [menuAperto, setMenuAperto] = useState(false);

  function apriMenu() {
    const d = menu.current;
    if (!d || d.open) return;
    d.showModal();
    setMenuAperto(true);
    document.documentElement.classList.add("blocca-scorrimento");
  }

  function chiudiMenu() {
    menu.current?.close();
  }

  function alChiudere() {
    setMenuAperto(false);
    document.documentElement.classList.remove("blocca-scorrimento");
  }

  // A ogni cambio di pagina il menu si chiude.
  useEffect(() => {
    if (menu.current?.open) menu.current.close();
  }, [path]);

  function saltaAlContenuto(evento: MouseEvent<HTMLAnchorElement>) {
    // Con la navigazione ad hash l'ancora non deve modificare l'indirizzo.
    evento.preventDefault();
    const principale = document.getElementById("contenuto");
    principale?.focus({ preventScroll: true });
    principale?.scrollIntoView();
  }

  function clicSulFondo(evento: MouseEvent<HTMLDialogElement>) {
    if (evento.target === evento.currentTarget) chiudiMenu();
  }

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <a
        href="#contenuto"
        onClick={saltaAlContenuto}
        className="btn fixed left-3 top-3 z-50 -translate-y-[300%] focus:translate-y-0 print:hidden"
      >
        Vai al contenuto
      </a>

      <header className="z-30 border-b-2 border-ink bg-carta md:sticky md:top-0 print:hidden">
        <div className="contenitore flex items-center justify-between gap-4 py-2.5 md:py-3">
          <Link to="/" className="flex min-h-11 items-center">
            <LogoParrocchiaO className="h-11 w-auto sm:h-12" />
            <span className="sr-only">{identita.nome}: pagina iniziale</span>
          </Link>

          <nav aria-label="Principale" className="hidden md:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {rotteHeader.map((r) => (
                <li key={r.path} className={cn(!PRIORITARIE.includes(r.path) && "hidden xl:block")}>
                  <Link to={r.path} className="voce-nav">
                    {r.breve}
                  </Link>
                </li>
              ))}
              <li className="ml-3 xl:hidden">
                <button
                  type="button"
                  onClick={apriMenu}
                  aria-haspopup="dialog"
                  aria-expanded={menuAperto}
                  className="btn btn-chiaro min-h-11 px-4 py-2"
                >
                  <IconaMenu className="size-5" />
                  Menu
                </button>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={apriMenu}
            aria-haspopup="dialog"
            aria-expanded={menuAperto}
            aria-label="Apri menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border-2 border-ink bg-carta text-ink hover:bg-carta-2 md:hidden"
          >
            <IconaMenu className="size-6" />
          </button>
        </div>
      </header>

      <main id="contenuto" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <footer className="su-indaco bg-indaco text-carta print:hidden">
        <Onda chiara className="mt-5" />
        <div className="contenitore grid gap-x-10 gap-y-12 pb-12 pt-10 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <LogoParrocchiaO className="h-12 w-auto brightness-0 invert" />
            <span className="sr-only">{identita.nome}</span>
            {identita.denominazioneEstesa || identita.indirizzo || identita.codiceFiscale ? (
              <address className="mt-4 space-y-1 text-[0.9rem] leading-snug text-carta/80">
                {identita.denominazioneEstesa ? <p className="font-bold text-carta">{identita.denominazioneEstesa}</p> : null}
                {identita.indirizzo ? <p>{identita.indirizzo}</p> : null}
                {identita.codiceFiscale ? <p>C.F. {identita.codiceFiscale}</p> : null}
              </address>
            ) : null}
          </div>

          <div className="xl:col-span-4">
            <h2 className="rubrica">Orario delle celebrazioni</h2>
            <OrariCompatti className="mt-3" />
          </div>

          <nav aria-label="Piè di pagina" className="md:col-span-2 xl:col-span-4">
            <h2 className="rubrica">Tutte le pagine</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-6">
              <li>
                <Link to="/" className="flex min-h-11 items-center hover:text-ocra aria-[current=page]:text-ocra">
                  Home
                </Link>
              </li>
              {rotte.map((r) => (
                <li key={r.path}>
                  <Link to={r.path} className="flex min-h-11 items-center hover:text-ocra aria-[current=page]:text-ocra">
                    {r.breve}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>

      {/* Menu completo su mobile */}
      <dialog
        ref={menu}
        className="menu-dialog su-indaco"
        aria-labelledby="menu-titolo"
        onClose={alChiudere}
        onClick={clicSulFondo}
      >
        <div className="flex h-full flex-col bg-indaco">
          <div className="flex items-center justify-between gap-4 border-b border-carta/25 px-5 py-3">
            <h2 id="menu-titolo" className="rubrica">
              Menu
            </h2>
            <button
              type="button"
              onClick={chiudiMenu}
              className="inline-flex min-h-12 items-center gap-2 border-2 border-carta px-4 font-bold hover:bg-carta hover:text-ink"
            >
              <IconaChiudi className="size-5" />
              Chiudi
            </button>
          </div>

          <nav aria-label="Tutte le pagine" className="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
            <ul>
              <li className="border-b border-carta/20">
                <Link
                  to="/"
                  onClick={chiudiMenu}
                  className="grid min-h-14 grid-cols-[2.75rem_1fr] items-baseline gap-x-2 py-3 hover:text-ocra aria-[current=page]:text-ocra"
                >
                  <IconaArco className="h-6 w-6 self-center text-carta" />
                  <span className="font-display text-[1.45rem] font-medium leading-tight">Home</span>
                </Link>
              </li>
              {rotteHeader.map((r) => (
                <li key={r.path} className="border-b border-carta/20">
                  <Link
                    to={r.path}
                    onClick={chiudiMenu}
                    className="block min-h-14 py-2.5 hover:text-ocra aria-[current=page]:text-ocra"
                  >
                    <span className="block font-display text-[1.45rem] font-medium leading-tight">{r.titolo}</span>
                    <span className="block text-[0.9rem] leading-snug text-carta/80">{r.sommario}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
