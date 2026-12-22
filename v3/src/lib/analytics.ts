import { GOATCOUNTER_CODE } from "../data/site";

type GoatCounterPayload = {
  path: string;
  title?: string;
  referrer?: string;
  event?: boolean;
};

type GoatCounterGlobal = {
  no_onload?: boolean;
  count?: (vars?: GoatCounterPayload) => void;
};

declare global {
  interface Window {
    goatcounter?: GoatCounterGlobal;
  }
}

const CODE_REGEX = /^[a-z0-9-]+$/i;
const IMMEDIATE_STRIP_PARAMS = ["fbclid"];
const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
  "src",
  "source",
  "campaign",
];

let scriptCaricato = false;
let scriptFallito = false;
let primaVisitaRegistrata = false;
const codaEventi: GoatCounterPayload[] = [];

function codiceValido(): string {
  const code = GOATCOUNTER_CODE.trim();
  return CODE_REGEX.test(code) ? code : "";
}

export function statisticheAttive(): boolean {
  return Boolean(codiceValido());
}

function hostLocale(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || !host.includes(".")) return true;
  if (
    host.endsWith(".local") ||
    host.endsWith(".localhost") ||
    host.endsWith(".test") ||
    host.endsWith(".internal")
  ) {
    return true;
  }
  if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host)) return true;
  const match172 = /^172\.(\d+)\./.exec(host);
  if (match172) {
    const secondo = Number(match172[1]);
    if (secondo >= 16 && secondo <= 31) return true;
  }
  return false;
}

function ambientePubblicoAttivo(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  if (window.location.protocol !== "https:") return false;
  return !hostLocale(window.location.hostname);
}

function pulisciParametriUrl(parametri: readonly string[]) {
  if (typeof window === "undefined" || typeof window.history?.replaceState !== "function") return;
  if (!window.location.search) return;

  try {
    const url = new URL(window.location.href);
    let modificato = false;
    for (const param of parametri) {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        modificato = true;
      }
    }
    if (!modificato) return;

    const nuovaUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(window.history.state, "", nuovaUrl);
  } catch {
    // Ignora eventuali restrizioni del browser sulla riscrittura della cronologia.
  }
}

function invia(payload: GoatCounterPayload) {
  pulisciParametriUrl(IMMEDIATE_STRIP_PARAMS);
  if (!ambientePubblicoAttivo()) return;
  const code = codiceValido();
  if (!code || scriptFallito) return;

  if (typeof window.goatcounter?.count === "function") {
    window.goatcounter.count(payload);
    pulisciParametriUrl(TRACKING_PARAMS);
    return;
  }

  codaEventi.push(payload);
  assicuraScript(code);
}

function assicuraScript(code: string) {
  if (scriptCaricato) return;
  scriptCaricato = true;

  window.goatcounter = { ...(window.goatcounter ?? {}), no_onload: true };

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;

  script.onload = () => {
    const count = window.goatcounter?.count;
    if (typeof count === "function") {
      while (codaEventi.length > 0) {
        const next = codaEventi.shift();
        if (next) count(next);
      }
    }
    pulisciParametriUrl(TRACKING_PARAMS);
  };

  script.onerror = () => {
    scriptFallito = true;
    codaEventi.length = 0;
    pulisciParametriUrl(TRACKING_PARAMS);
  };

  document.head.appendChild(script);
}

/** Registra la visualizzazione di una pagina. */
export function registraVisita(path: string, title: string) {
  const payload: GoatCounterPayload = primaVisitaRegistrata
    ? { path, title, referrer: "" }
    : { path, title };
  primaVisitaRegistrata = true;
  invia(payload);
}

/** Registra un clic/evento personalizzato (es. apertura volantino o canale). */
export function registraEvento(path: string, title?: string) {
  invia({ path, title, event: true });
}
