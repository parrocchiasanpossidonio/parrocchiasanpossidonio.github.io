import { GalleriaFoto } from "../components/Galleria";
import { IconaDocumento } from "../components/Icone";
import { Intestazione, Sezione } from "../components/ui";
import { gallerie, LETTURE_CROCIFISSO_PDF } from "../data/site";

export default function SagraCrocifisso() {
  const fotoStoria = gallerie["storia crocifisso"] ?? [];
  const fotoProcessione = gallerie["processione"] ?? [];

  return (
    <>
      <Intestazione sezione="Festa parrocchiale" titolo="Sagra del Crocifisso">
        {/* <div className="space-y-4"> */}
          {/* <p>La storia del Crocifisso venerato nella nostra chiesa parrocchiale e la processione della quarta domenica di agosto.</p> */}
          {LETTURE_CROCIFISSO_PDF ? (
            <a
              href={LETTURE_CROCIFISSO_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <IconaDocumento className="size-5 shrink-0" />
              Letture della Messa (PDF)
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="btn btn-chiaro cursor-not-allowed opacity-70"
            >
              <IconaDocumento className="size-5 shrink-0" />
              Letture della Messa (PDF)
            </button>
          )}
        {/* </div> */}
      </Intestazione>

      <Sezione id="crocifisso-storia" rubrica="Storia" titolo="Storia del Crocifisso">
        <div className="space-y-8">
          <div className="max-w-[68ch] space-y-4">
            <p>
              Era un giovedì il 21 agosto 1806, quando il Crocifisso che si venera nella nostra chiesa parrocchiale
              venne qui trasportato con una solenne processione.
            </p>
            <p>
              Il marchesato di San Possidonio non esisteva più, spezzato via nel 1797 dalla Rivoluzione francese e
              dall'avvento della Repubblica Cisalpina. Napoleone Bonaparte aveva soppresso gli ordini monastici e il
              Crocifisso che si trovava nella chiesa dei frati Cappuccini di Concordia sulla Secchia era diventato
              bottino di guerra, e avrebbe seguito le sorti di tante nostre opere d'arte trafugate da Napoleone e
              "ospitate" nei musei francesi, se il marchese Pietro Tacoli non si fosse mosso presso la prefettura
              dipartimentale di Modena.
            </p>
            <p>
              Questo è il testo del documento che si trova nell'archivio storico della Chiesa Parrocchiale:
            </p>
            <blockquote className="border-l-4 border-minio-vivo bg-carta-2/60 px-5 py-4 italic text-ink">
              «Nell'anno 1806 il 21 Agosto si fece solennemente il trasporto della miracolosa immagine del Santo
              Crocefisso che si venera nella chiesa dei Padri Cappuccini di Concordia, ottenuto in dono dalla Prefettura
              dipartimento di Modena mediante le religiose premure del Sig. marchese Pietro Tacoli che assieme con
              tutta la eccellentissima famiglia nella processione a piedi con torcia accesa, incominciando dalla casa
              del Sig. Domenico Venturini in cui luminosamente aveva fatto ornare ad uso di cappella la sua sala ed
              esposto il Santo Simulacro per poscia trasportarlo alla Chiesa Parrocchiale e riporlo nell'altare fatto
              erigere con le spontanee delazioni dei parrocchiani.»
            </blockquote>
            <p>
              Da quel momento il Crocifisso fu nascosto e custodito nell'altare laterale in legno della Chiesa
              parrocchiale, costruito appositamente come scrigno di questo inestimabile tesoro. La parte più antica
              dell'opera è la croce lignea, mentre sembra essere posteriore la statua raffigurante il Cristo: scultura
              in paglia e gesso risalente ad una scuola artistica del bolognese.
            </p>
            <p>
              Da quel lontano 1806 ogni anno la quarta domenica di Agosto si è celebrata ininterrottamente la
              processione che ricorda l'avvenimento. A seguito del terremoto del 2012 la statua del Cristo è stata
              distrutta: si è salvata solo la croce di legno. Sulla croce è stata realizzata una copia del Cristo in
              cartapesta da parte di un artista leccese. È questa copia che si trova attualmente nella sala della
              comunità parrocchiale.
            </p>
          </div>

          <GalleriaFoto immagini={fotoStoria} titoloSezione="Storia del Crocifisso" />
        </div>
      </Sezione>

      <Sezione id="crocifisso-processione" rubrica="Tradizione" titolo="La processione storica">
        <div className="space-y-8">
          <div className="max-w-[68ch] space-y-4">
            <p>
              Ogni anno, in occasione della Sagra del Crocifisso nella quarta domenica di agosto, la comunità di San
              Possidonio rinnova il cammino solenne lungo le vie del paese in ricordo della traslazione del 1806. La
              processione unisce preghiera, canti e partecipazione delle famiglie e delle associazioni parrocchiali,
              mantenendo viva una devozione tramandata di generazione in generazione.
            </p>
          </div>

          <GalleriaFoto immagini={fotoProcessione} titoloSezione="Processione storica" />
        </div>
      </Sezione>
    </>
  );
}
