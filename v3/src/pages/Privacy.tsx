import { Intestazione } from "../components/ui";
import { contenuti } from "../data/site";
import { statisticheAttive } from "../lib/analytics";

export default function Privacy() {
  const email = contenuti.contatti.email || "parrocchiasanpossidonio@gmail.com";
  const conStatistiche = statisticheAttive();

  return (
    <>
      <Intestazione sezione="Riservatezza" titolo="Privacy" />
      <section className="contenitore">
        <div className="max-w-[68ch] space-y-8 border-t-2 border-ink pt-6">
          <div className="space-y-3">
            <h2 className="text-[1.6rem]">1. Titolare del trattamento</h2>
            <p>
              Il Titolare del trattamento dei dati è la{" "}
              <strong>Parrocchia di San Possidonio Vescovo, Diocesi di Carpi</strong>, con sede in Piazza Andreoli, 2,
              41039 San Possidonio (MO). Per qualsiasi richiesta in materia di protezione dei dati personali è possibile
              scrivere a{" "}
              <a className="link" href={`mailto:${encodeURIComponent(email)}`}>
                {email}
              </a>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.6rem]">2. Cookie e dati raccolti dal sito</h2>
            {conStatistiche ? (
              <p>
                Questo sito non utilizza cookie di profilazione, archiviazione locale a fini di tracciamento o moduli di
                raccolta dati. Per conoscere in modo aggregato le pagine più consultate viene utilizzato{" "}
                <strong>GoatCounter</strong>, uno strumento di statistica senza cookie che non profila i visitatori e
                non memorizza gli indirizzi IP su disco (servizio ospitato nell'Unione Europea, Germania). La base
                giuridica è il legittimo interesse alla manutenzione e al miglioramento informativo del sito (art. 6,
                par. 1, lett. f GDPR). I font e le risorse grafiche restano serviti direttamente dalle pagine del sito.
              </p>
            ) : (
              <p>
                Questo sito non utilizza cookie di profilazione, sistemi di tracciamento o statistiche, né moduli di
                raccolta dati. I font e le risorse grafiche sono serviti direttamente dalle pagine del sito senza
                richiamare servizi esterni di terze parti durante la navigazione.
              </p>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.6rem]">3. Hosting, dati tecnici e conservazione</h2>
            <p>
              Il sito è ospitato tramite il servizio statico GitHub Pages (fornito da GitHub, Inc.). Per erogare le
              pagine e garantire la sicurezza dell'infrastruttura, i server di hosting registrano nei log tecnici
              l'indirizzo IP e i dati essenziali della richiesta HTTP. Il conferimento di tali dati è implicito nell'uso
              dei protocolli di comunicazione Internet ed è necessario per la navigazione; la base giuridica è il
              legittimo interesse alla sicurezza e al funzionamento del servizio (art. 6, par. 1, lett. f GDPR). I log
              vengono conservati per il tempo strettamente necessario alle finalità di sicurezza tecnica, secondo le
              policy del fornitore. L'eventuale trasferimento di dati verso gli Stati Uniti avviene nel rispetto del capo
              V del GDPR, sulla base della Decisione di adeguatezza UE-USA (Data Privacy Framework) e delle Clausole
              Contrattuali Standard adottate dal fornitore.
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
              contattando il Titolare all'indirizzo{" "}
              <a className="link" href={`mailto:${encodeURIComponent(email)}`}>
                {email}
              </a>
              . È inoltre sempre possibile proporre reclamo al Garante per la protezione dei dati personali.
            </p>
          </div>

          <p className="border-t border-ink/25 pt-4 text-[0.95rem] text-ink-2">
            Ultimo aggiornamento: novembre 2026.
          </p>
        </div>
      </section>
    </>
  );
}
