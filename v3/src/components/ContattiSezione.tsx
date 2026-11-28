import type { ComponentType, SVGProps } from "react";
import { contenuti } from "../data/site";
import { IconaBusta, IconaFacebook, IconaInstagram, IconaTelefono, IconaWhatsApp } from "./Icone";

type Icona = ComponentType<SVGProps<SVGSVGElement>>;

export function BannerWhatsApp() {
  const url = contenuti.contatti.whatsapp;

  return (
    <section aria-labelledby="banner-whatsapp-titolo" className="contenitore py-4 lg:py-6">
      <div className="su-indaco flex flex-col items-start justify-between gap-6 border-2 border-ink bg-indaco p-6 text-carta shadow-[6px_6px_0_var(--color-minio-vivo)] sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <IconaWhatsApp className="mt-1 size-9 shrink-0 text-ocra" />
          <div>
            <p className="rubrica">Canale WhatsApp</p>
            <h2 id="banner-whatsapp-titolo" className="mt-1 text-[1.6rem] sm:text-[1.95rem]">
              Segui il canale WhatsApp della parrocchia
            </h2>
            <p className="mt-1.5 max-w-[54ch] text-[0.975rem] text-carta/85">
              Aggiornamenti rapidi su orari delle celebrazioni, avvisi settimanali ed eventi della comunità.
            </p>
          </div>
        </div>

        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ocra shrink-0"
          >
            <IconaWhatsApp className="size-5" />
            Segui il canale
          </a>
        ) : (
          <span className="inline-flex min-h-12 shrink-0 items-center gap-2 border-2 border-carta/40 px-4 py-2 text-sm font-bold text-carta/85">
            <IconaWhatsApp className="size-5 text-ocra" />
            Canale in arrivo
          </span>
        )}
      </div>
    </section>
  );
}

export function ElencoContatti() {
  const c = contenuti.contatti;

  const diretti: { label: string; value: string; href: string; Icona: Icona }[] = [
    {
      label: "Email",
      value: c.email,
      href: c.email ? `mailto:${encodeURIComponent(c.email)}` : "",
      Icona: IconaBusta,
    },
    {
      label: "Telefono",
      value: c.telefono,
      href: c.telefono ? `tel:${c.telefono.replace(/[ ()-]/g, "")}` : "",
      Icona: IconaTelefono,
    },
  ];

  const social: { label: string; href: string; Icona: Icona }[] = [
    { label: "Instagram", href: c.instagram, Icona: IconaInstagram },
    { label: "Facebook", href: c.facebook, Icona: IconaFacebook },
    { label: "WhatsApp", href: c.whatsapp, Icona: IconaWhatsApp },
  ];

  return (
    <div className="space-y-8">
      <ul className="grid gap-5 md:grid-cols-2">
        {diretti.map(({ label, value, href, Icona }) => (
          <li key={label} className="border-2 border-ink bg-carta p-5 shadow-[4px_4px_0_var(--color-carta-2)]">
            <div className="flex items-center gap-2.5">
              <Icona className="size-5 text-minio" />
              <h3 className="rubrica">{label}</h3>
            </div>
            {href ? (
              <a className="link mt-3 inline-flex min-h-11 items-center break-all" href={href}>
                {value}
              </a>
            ) : (
              <p className="mt-3 text-ink-2">Non disponibile</p>
            )}
          </li>
        ))}
      </ul>

      <div>
        <h3 className="rubrica">Canali social</h3>
        <ul className="mt-3 flex flex-wrap gap-4">
          {social.map(({ label, href, Icona }) => (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Seguici su ${label}`}
                  title={label}
                  className="btn btn-chiaro min-h-12 gap-3"
                >
                  <Icona className="size-5 shrink-0" />
                  <span>{label}</span>
                </a>
              ) : (
                <span
                  aria-label={`${label}: non disponibile`}
                  className="inline-flex min-h-12 items-center gap-3 border-2 border-dashed border-ink/50 bg-carta px-4 py-2 text-sm font-bold text-ink-2"
                >
                  <Icona className="size-5 shrink-0" />
                  <span>{label}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
