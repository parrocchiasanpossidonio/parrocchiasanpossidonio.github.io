import { GalleriaFoto } from "../components/Galleria";
import { Intestazione, Sezione } from "../components/ui";
import { gallerie } from "../data/site";

export default function SantoPatrono() {
  const foto = gallerie["santo patrono"] ?? [];

  return (
    <>
      <Intestazione sezione="16 maggio" titolo="Santo Patrono">
        {/* <p>San Possidonio vescovo, patrono della comunità parrocchiale.</p> */}
      </Intestazione>

      <Sezione id="patrono-preghiera" rubrica="Preghiera" titolo="Preghiera a San Possidonio">
        <div className="max-w-[68ch] space-y-4 border-2 border-ink bg-carta p-6 shadow-[5px_5px_0_var(--color-carta-2)] sm:p-8">
          <p>
            San Possidonio, ci rivolgiamo a te come amico e protettore. Tu che, come vescovo, hai trasmesso alla
            Chiesa la fede degli apostoli, custodisci in noi il dono della verità ricevuta. Nella tua esistenza terrena,
            insieme con Sant'Agostino ed altri santi, hai fatto esperienza di una comunità di amici votati ad una vita
            evangelica di fraternità e povertà.
          </p>
          <p>
            Aiutaci a cercare prima di ogni cosa il Regno di Dio e la sua giustizia, a collocare il nostro tesoro in
            cielo, ad amare i fratelli come Cristo ci ha insegnato. Nella Chiesa del tuo tempo, lacerata da profonde
            divisioni, hai cercato che tutti i cristiani formassero un cuor solo e un'anima sola. Fa' risplendere anche
            oggi tra i cristiani divisi il dono dell'unità e della pace, a gloria del Padre, del Figlio e dello Spirito
            Santo.
          </p>
          <p className="font-display text-[1.25rem] font-medium text-minio">Amen.</p>
        </div>
      </Sezione>

      <Sezione id="patrono-storia" rubrica="Storia" titolo="La storia del Santo">
        <div className="max-w-[68ch] space-y-4">
          <p>
            Gli storici ed i ricercatori sono concordi su un dato di fatto: le reliquie di San Possidonio, arrivate a
            Reggio Emilia fra l'870 e l'875 durante il regno dell'imperatore carolingio Ludovico II, provengono dalla
            cripta situata in territorio di Crispiano (Taranto), in contrada Carucci.
          </p>
          <p>
            Concordano altresì che San Possidonio è il vescovo Possidio di Numidia, biografo di Sant'Agostino, arrivato
            insieme ad un gruppo di fedeli in fuga dalle invasioni dei Vandali.
          </p>
          <p>
            Il Santo è stato per anni patrono di Carpi e dà il nome al comune modenese di San Possidonio.
          </p>
          <p className="font-bold">Mirandola e San Possidonio (Modena) lo festeggiano il 16 Maggio.</p>
        </div>
      </Sezione>

      <Sezione id="patrono-immagini" rubrica="Immagini" titolo="Immagini di San Possidonio">
        <GalleriaFoto immagini={foto} titoloSezione="Santo Patrono" />
      </Sezione>
    </>
  );
}
