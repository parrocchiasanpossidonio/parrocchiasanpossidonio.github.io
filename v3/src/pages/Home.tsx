import { AvvisoSettimana } from "../components/Bacheca";
import { BannerWhatsApp, ElencoContatti } from "../components/ContattiSezione";
import { ElencoEventi } from "../components/EventiLista";
import { Edicola } from "../components/Messe";
import { FrecciaLink, Onda, Sezione } from "../components/ui";

export default function Home() {
  return (
    <>
      {/* 1. Orari e Banner WhatsApp */}
      <section aria-labelledby="home-titolo" className="contenitore pb-10 pt-6 md:pt-12 lg:pb-14 lg:pt-10">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-y-7">
          <div className="md:col-span-2 lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <h1 id="home-titolo" tabIndex={-1}>
              <span className="block text-[clamp(1.75rem,6.4vw,3rem)] font-normal italic leading-none text-indaco">
                Parrocchia di
              </span>
              <span className="mt-2 block text-[clamp(3rem,11.8vw,7.5rem)] leading-[0.92] tracking-[-0.045em]">
                <span className="block">San</span>
                <span className="block">Possidonio</span>
              </span>
            </h1>
            <Onda className="mt-5 w-36 md:mt-6" />
          </div>

          <Edicola className="md:row-span-2 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 lg:self-start" />

          {/* <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <p className="lead max-w-[36ch]">
              Qui trovi l'orario delle celebrazioni, gli avvisi, gli eventi e i contatti.
            </p>
          </div> */}

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-3">
            <BannerWhatsApp />
          </div>
        </div>
      </section>

      {/* 3. Avvisi */}
      <Sezione
        id="home-avvisi"
        rubrica="Avvisi"
        titolo="Avviso della settimana"
        azione={<FrecciaLink to="/avvisi">Vedi gli avvisi precedenti</FrecciaLink>}
      >
        <AvvisoSettimana />
      </Sezione>

      {/* 4. Eventi */}
      <Sezione
        id="home-eventi"
        rubrica="Eventi"
        titolo="Prossimi eventi"
        azione={<FrecciaLink to="/eventi">Tutti gli eventi</FrecciaLink>}
      >
        <ElencoEventi soloFuturi />
      </Sezione>

      {/* 5. Contatti */}
      <Sezione
        id="home-contatti"
        rubrica="Recapiti"
        titolo="Contatti"
        azione={<FrecciaLink to="/contatti">Pagina contatti</FrecciaLink>}
        className="pb-14 lg:pb-20"
      >
        <ElencoContatti />
      </Sezione>
    </>
  );
}
