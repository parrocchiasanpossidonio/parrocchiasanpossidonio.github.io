import {
  createContext,
  useContext,
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

/**
 * Router minimale basato su History API e percorsi statici pre-renderizzati (/percorso/).
 *
 * Ogni rotta pubblica dispone del proprio file HTML statico per SEO e caricamento diretto;
 * in navigazione client le transizioni restano istantanee senza ricaricare l'intera pagina.
 */

const NAV_EVENT = "app:navigate";
const SsrPathContext = createContext<string | null>(null);

export function normalizePath(raw: string): string {
  const clean = raw.split(/[?#]/)[0] || "/";
  const collapsed = clean.replace(/\/{2,}/g, "/");
  if (collapsed.length > 1) return collapsed.replace(/\/+$/, "") || "/";
  return collapsed || "/";
}

function leggiPercorso(): string {
  if (typeof window === "undefined") return "/";
  const pathname = normalizePath(window.location.pathname);
  // Compatibilità con vecchi segnalibri ad hash (#/percorso).
  if (pathname === "/" && window.location.hash.startsWith("#/")) {
    return normalizePath(window.location.hash.slice(1));
  }
  return pathname;
}

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(NAV_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(NAV_EVENT, callback);
  };
}

export function RouterProvider({ ssrPath, children }: { ssrPath?: string; children: ReactNode }) {
  return <SsrPathContext.Provider value={ssrPath ? normalizePath(ssrPath) : null}>{children}</SsrPathContext.Provider>;
}

/** Percorso corrente normalizzato, ad esempio "/orari-celebrazioni". */
export function usePath(): string {
  const ssrPath = useContext(SsrPathContext);
  const clientPath = useSyncExternalStore(subscribe, leggiPercorso, () => ssrPath ?? "/");
  return ssrPath ?? clientPath;
}

/** Converte un percorso interno nell'href statico corrispondente (es. "/orari-celebrazioni/"). */
export function href(to: string): string {
  const norm = normalizePath(to);
  return norm === "/" ? "/" : `${norm}/`;
}

/** Aggiorna l'URL del browser tramite History API senza ricaricare la pagina. */
export function navigate(to: string, { replace = false }: { replace?: boolean } = {}) {
  if (typeof window === "undefined") return;
  const target = href(to);
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (current !== target) {
    if (replace) {
      window.history.replaceState(null, "", target);
    } else {
      window.history.pushState(null, "", target);
    }
  }
  window.dispatchEvent(new Event(NAV_EVENT));
}

/** Porta in cima alla pagina e sposta il focus sul titolo principale. */
export function vaiAlTitolo() {
  window.scrollTo(0, 0);
  document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: ReactNode;
};

export function Link({ to, children, onClick, target, download, ...rest }: LinkProps) {
  const path = usePath();
  const corrente = path === normalizePath(to);

  function gestisciClick(evento: MouseEvent<HTMLAnchorElement>) {
    onClick?.(evento);
    if (
      evento.defaultPrevented ||
      evento.button !== 0 ||
      evento.metaKey ||
      evento.ctrlKey ||
      evento.shiftKey ||
      evento.altKey ||
      target ||
      download !== undefined
    ) {
      return;
    }
    evento.preventDefault();
    if (corrente) {
      vaiAlTitolo();
    } else {
      navigate(to);
    }
  }

  return (
    <a
      href={href(to)}
      target={target}
      download={download}
      aria-current={corrente ? "page" : undefined}
      onClick={gestisciClick}
      {...rest}
    >
      {children}
    </a>
  );
}
