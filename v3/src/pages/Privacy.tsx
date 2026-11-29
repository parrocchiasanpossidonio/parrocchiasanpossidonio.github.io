import { Intestazione } from "../components/ui";
import { contenuti, identita } from "../data/site";

export default function Privacy() {
  const email = contenuti.contatti.email;
  const denominazione = identita.denominazioneEstesa || identita.nome;

  return (
    <>
      <Intestazione sezione="Riservatezza" titolo="Privacy" />
      <section className="contenitore">
        <div className="max-w-[68ch] space-y-8 border-t-2 border-ink pt-6">
          <div className="space-y-3">
            <h2 className="text-[1.6rem]">1. Titolare del trattamento</h2>
            <p>
              Il Titolare del trattamento dei dati è <strong>{denominazione}</strong>
              {identita.indirizzo ? `, con sede in ${identita.indirizzo}` : ""}
              {identita.codiceFiscale ? ` (C.F. ${identita.codiceFiscale})` : ""}.
              {email ? (
                <>
                  {" "}
                  Per qualsiasi richiesta in materia di protezione dei dati personali è possibile scrivere a{" "}
                  <a className="link" href={`mailto:${encodeURIComponent(email)}`}>
                    {email}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.6rem]">2. Cookie e dati raccolti dal sito</h2>
            <p>
              Questo sito non utilizza cookie di profilazione, sistemi di tracciamento o statistiche, né moduli di
              raccolta dati. I font e le risorse grafiche sono serviti direttamente dalle pagine del sito senza
              richiamare servizi esterni di terze parti durante la navigazione.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.6rem]">3. Hosting e dati tecnici di navigazione</h2>
            <p>
              Il sito è ospitato tramite il servizio statico GitHub Pages (fornito da GitHub, Inc.). Per erogare le
              pagine e garantire la sicurezza dell'infrastruttura, i server di hosting possono registrare nei log tecnici
              l'indirizzo IP e i dati essenziali della richiesta HTTP (base giuridica: legittimo interesse alla
              sicurezza e al funzionamento del servizio, art. 6, par. 1, lett. f GDPR). L'eventuale trattamento su
              infrastrutture extra-UE avviene secondo le garanzie previste dal fornitore.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.6rem]">4. Collegamenti esterni e canali social</h2>
            <p>
              I collegamenti verso Instagram, Facebook e il canale WhatsApp aprono piattaforme esterne solo su azione
              volontaria dell'utente; la navigazione su tali servizi è regolata dalle rispettive informative privacy.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.6rem]">5. Diritti dell'interessato</h2>
            <p>
              Ai sensi degli artt. 15–22 del Regolamento (UE) 2016/679 (GDPR), l'interessato può chiedere l'accesso, la
              rettifica, la cancellazione o la limitazione dei propri dati personali, nonché opporsi al trattamento,
              contattando il Titolare
              {email ? (
                <>
                  {" "}
                  all'indirizzo{" "}
                  <a className="link" href={`mailto:${encodeURIComponent(email)}`}>
                    {email}
                  </a>
                </>
              ) : null}
              . È inoltre sempre possibile proporre reclamo al Garante per la protezione dei dati personali.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
