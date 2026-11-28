import dati from "../../../contenuti.json";
import { adapt } from "./adapter.mjs";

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

export const identita = {
  nome: "Parrocchia di San Possidonio",
  nomeBreve: "San Possidonio",
  localita: "San Possidonio",
};

export const NOTA_DEMO = "Anteprima locale: contenuti operativi da confermare. Non è il sito ufficiale.";

export const rotte = [
  { path: "/orari-celebrazioni", numero: "I", breve: "Orari", titolo: "Orario delle celebrazioni", sommario: "Celebrazioni" },
  { path: "/avvisi", numero: "II", breve: "Avvisi", titolo: "Avvisi", sommario: "La bacheca" },
  { path: "/eventi", numero: "III", breve: "Eventi", titolo: "Eventi", sommario: "Appuntamenti e locandine" },
  { path: "/contatti", numero: "IV", breve: "Contatti", titolo: "Contatti", sommario: "Recapiti" },
  { path: "/privacy", numero: "V", breve: "Privacy", titolo: "Privacy", sommario: "Informativa in bozza" },
];
