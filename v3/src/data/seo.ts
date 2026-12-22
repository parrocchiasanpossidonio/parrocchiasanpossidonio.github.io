import { contenuti, identita } from "./site";

export const SITE_URL = "https://parrocchiasanpossidonio.github.io";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export type RouteSeo = {
  path: string;
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  inSitemap: boolean;
  breadcrumbName?: string;
};

export const ROUTES_SEO: RouteSeo[] = [
  {
    path: "/",
    title: "Parrocchia di San Possidonio (MO) — Orari Messe, Avvisi, Eventi e Contatti",
    description:
      "Sito ufficiale della Parrocchia di San Possidonio Vescovo (Diocesi di Carpi, Piazza Andreoli 2): orari delle S. Messe, avvisi settimanali, eventi, Grande Presepe e contatti.",
    canonicalPath: "/",
    robots: "index, follow",
    inSitemap: true,
  },
  {
    path: "/orari-celebrazioni",
    title: "Orari delle celebrazioni e S. Messe · Parrocchia di San Possidonio",
    description:
      "Orari delle S. Messe feriali, prefestive e festive nella Parrocchia di San Possidonio (MO), Diocesi di Carpi.",
    canonicalPath: "/orari-celebrazioni/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Orario delle celebrazioni",
  },
  {
    path: "/orari-messe",
    title: "Orari delle celebrazioni e S. Messe · Parrocchia di San Possidonio",
    description:
      "Orari delle S. Messe feriali, prefestive e festive nella Parrocchia di San Possidonio (MO), Diocesi di Carpi.",
    canonicalPath: "/orari-celebrazioni/",
    robots: "noindex, follow",
    inSitemap: false,
  },
  {
    path: "/avvisi",
    title: "Avvisi parrocchiali · Parrocchia di San Possidonio",
    description:
      "Bacheca degli avvisi settimanali, comunicazioni e fogli parrocchiali della Parrocchia di San Possidonio.",
    canonicalPath: "/avvisi/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Avvisi",
  },
  {
    path: "/eventi",
    title: "Eventi e appuntamenti · Parrocchia di San Possidonio",
    description:
      "Prossimi eventi, incontri, iniziative e locandine della comunità parrocchiale di San Possidonio.",
    canonicalPath: "/eventi/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Eventi",
  },
  {
    path: "/volantini",
    title: "Eventi e appuntamenti · Parrocchia di San Possidonio",
    description:
      "Prossimi eventi, incontri, iniziative e locandine della comunità parrocchiale di San Possidonio.",
    canonicalPath: "/eventi/",
    robots: "noindex, follow",
    inSitemap: false,
  },
  {
    path: "/grande-presepe",
    title: "Grande Presepe di Villa Varini · Parrocchia di San Possidonio",
    description:
      "Il Grande Presepe meccanizzato nel parco della settecentesca Villa Varini a San Possidonio (MO): storia, tradizione contadina e galleria fotografica.",
    canonicalPath: "/grande-presepe/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Grande Presepe",
  },
  {
    path: "/sagra-del-crocifisso",
    title: "Sagra del Crocifisso · Parrocchia di San Possidonio",
    description:
      "Storia del Crocifisso venerato a San Possidonio dal 1806, processione storica della quarta domenica di agosto e galleria fotografica.",
    canonicalPath: "/sagra-del-crocifisso/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Sagra del Crocifisso",
  },
  {
    path: "/santo-patrono",
    title: "San Possidonio Vescovo, Santo Patrono · Parrocchia di San Possidonio",
    description:
      "Storia di San Possidonio vescovo, patrono festeggiato il 16 maggio, preghiera e immagini della tradizione parrocchiale.",
    canonicalPath: "/santo-patrono/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Santo Patrono",
  },
  {
    path: "/caritas",
    title: "Caritas parrocchiale · Parrocchia di San Possidonio",
    description:
      "Orari di apertura e informazioni sul servizio Caritas della Parrocchia di San Possidonio (MO).",
    canonicalPath: "/caritas/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Caritas",
  },
  {
    path: "/contatti",
    title: "Contatti e recapiti · Parrocchia di San Possidonio",
    description:
      "Indirizzo, telefono, email e canali Instagram, Facebook e WhatsApp della Parrocchia di San Possidonio, Piazza Andreoli 2.",
    canonicalPath: "/contatti/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Contatti",
  },
  {
    path: "/privacy",
    title: "Informativa Privacy · Parrocchia di San Possidonio",
    description:
      "Informativa sul trattamento dei dati personali ai sensi del GDPR per il sito della Parrocchia di San Possidonio Vescovo.",
    canonicalPath: "/privacy/",
    robots: "index, follow",
    inSitemap: true,
    breadcrumbName: "Privacy",
  },
];

const SEO_BY_PATH = new Map(ROUTES_SEO.map((r) => [r.path, r]));

export const NOT_FOUND_SEO: RouteSeo = {
  path: "/404",
  title: "Pagina non trovata · Parrocchia di San Possidonio",
  description: "La pagina richiesta non è disponibile sul sito della Parrocchia di San Possidonio.",
  canonicalPath: "/",
  robots: "noindex, nofollow",
  inSitemap: false,
};

export function getRouteSeo(path: string): RouteSeo {
  return SEO_BY_PATH.get(path) ?? NOT_FOUND_SEO;
}

export function buildJsonLd(path: string, todayIso: string): Record<string, unknown> {
  const seo = getRouteSeo(path);
  const pageUrl = `${SITE_URL}${seo.canonicalPath}`;
  const churchId = `${SITE_URL}/#chiesa`;
  const websiteId = `${SITE_URL}/#website`;

  const sameAs = [
    contenuti.contatti.instagram,
    contenuti.contatti.facebook,
    contenuti.contatti.whatsapp,
  ].filter(Boolean);

  const address = {
    "@type": "PostalAddress",
    streetAddress: "Piazza Andreoli, 2",
    addressLocality: "San Possidonio",
    addressRegion: "MO",
    postalCode: "41039",
    addressCountry: "IT",
  };

  const church: Record<string, unknown> = {
    "@type": "CatholicChurch",
    "@id": churchId,
    name: identita.nome,
    alternateName: identita.denominazioneEstesa,
    url: `${SITE_URL}/`,
    image: OG_IMAGE_URL,
    address,
  };
  if (contenuti.contatti.telefono) {
    church.telephone = contenuti.contatti.telefono;
  }
  if (contenuti.contatti.email) {
    church.email = contenuti.contatti.email;
  }
  if (sameAs.length) {
    church.sameAs = sameAs;
  }

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${SITE_URL}/`,
    name: identita.nome,
    inLanguage: "it-IT",
    publisher: { "@id": churchId },
  };

  const webpage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: seo.title,
    description: seo.description,
    inLanguage: "it-IT",
    isPartOf: { "@id": websiteId },
    about: { "@id": churchId },
  };

  const graph: Record<string, unknown>[] = [church, website, webpage];

  if (seo.breadcrumbName && seo.inSitemap) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: seo.breadcrumbName,
          item: pageUrl,
        },
      ],
    });
  }

  if (path === "/" || path === "/eventi") {
    const upcoming = contenuti.volantini
      .filter((v) => Boolean(v.data && v.data >= todayIso))
      .sort((a, b) => (a.data ?? "").localeCompare(b.data ?? ""));

    for (const ev of upcoming) {
      const eventNode: Record<string, unknown> = {
        "@type": "Event",
        name: ev.titolo,
        startDate: ev.data,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        url: `${SITE_URL}/eventi/`,
        location: {
          "@type": "Place",
          name: identita.nome,
          address,
        },
        organizer: { "@id": churchId },
      };
      if (/\.(png|jpe?g|webp)$/i.test(ev.file)) {
        eventNode.image = `${SITE_URL}/${encodeURI(ev.file)}`;
      }
      graph.push(eventNode);
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
