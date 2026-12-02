import dati from "../../../contenuti.json";
import type { FotoGalleria } from "../components/Galleria";
import { adapt } from "./adapter.mjs";
import gallerieDati from "./gallerie.json";

export type Immagine = {
  id: string;
  src: string;
  larghezza: number;
  altezza: number;
  alt: string;
  didascalia: string;
};

export type Celebrazione = {
  giorno: string;
  ora: string;
  luogo?: string;
};

export type Avviso = {
  titolo: string;
  file?: string;
  testo?: string;
  data?: string;
};

export type Evento = {
  titolo: string;
  file: string;
  data?: string;
};

export type ContattiDati = {
  email: string;
  telefono: string;
  instagram: string;
  facebook: string;
  whatsapp: string;
};

export type Dati = {
  schema_version: number;
  messe: Celebrazione[];
  avvisi: Avviso[];
  volantini: Evento[];
  contatti: ContattiDati;
};

export const contenuti: Dati = adapt(dati);

export const gallerie: Record<string, FotoGalleria[]> = gallerieDati;

/** Inserire qui l'URL del PDF esterno delle letture della Messa per la Sagra del Crocifisso. */
export const LETTURE_CROCIFISSO_PDF = "";

/**
 * Codice sito GoatCounter (es. "parrocchiasanpossidonio" per https://parrocchiasanpossidonio.goatcounter.com/count).
 * Lasciare vuoto finché l'account su goatcounter.com non è stato creato.
 */
export const GOATCOUNTER_CODE = "parrocchiasanpossidonio";

export const identita = {
  nome: "Parrocchia di San Possidonio",
  nomeBreve: "San Possidonio",
  localita: "San Possidonio",
  // Campi facoltativi: compilare in seguito per mostrarli nel footer e nella pagina Privacy
  denominazioneEstesa: "Parrocchia di San Possidonio Vescovo, Diocesi di Carpi",
  indirizzo: "Piazza Andreoli, 2, 41039 San Possidonio MO",
  codiceFiscale: "",
};

export const rotte = [
  { path: "/orari-celebrazioni", breve: "Orari", titolo: "Orario delle celebrazioni", sommario: "Celebrazioni" },
  { path: "/avvisi", breve: "Avvisi", titolo: "Avvisi", sommario: "La bacheca" },
  { path: "/eventi", breve: "Eventi", titolo: "Eventi", sommario: "Appuntamenti e locandine" },
  { path: "/grande-presepe", breve: "Grande Presepe", titolo: "Grande Presepe", sommario: "Parco di Villa Varini" },
  { path: "/sagra-del-crocifisso", breve: "Sagra del Crocifisso", titolo: "Sagra del Crocifisso", sommario: "Storia e processione" },
  { path: "/santo-patrono", breve: "Santo Patrono", titolo: "Santo Patrono", sommario: "San Possidonio" },
  { path: "/caritas", breve: "Caritas", titolo: "Caritas", sommario: "Orari di apertura" },
  { path: "/contatti", breve: "Contatti", titolo: "Contatti", sommario: "Recapiti" },
  { path: "/privacy", breve: "Privacy", titolo: "Privacy", sommario: "Informativa" },
];
