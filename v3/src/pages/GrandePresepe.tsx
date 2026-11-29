import { GalleriaFoto } from "../components/Galleria";
import { Intestazione, Sezione } from "../components/ui";
import { gallerie } from "../data/site";

export default function GrandePresepe() {
  const foto = gallerie["presepe"] ?? [];

  return (
    <>
      <Intestazione sezione="Tradizione natalizia" titolo="Grande Presepe">
        {/* <p>Il museo contadino all'aperto nel parco della settecentesca Villa Varini.</p> */}
      </Intestazione>

      <Sezione id="presepe-storia" rubrica="Villa Varini" titolo="La tradizione del Grande Presepe">
        <div className="max-w-[68ch] space-y-4">
          <p>
            Il parco della settecentesca Villa Varini è il meraviglioso scenario naturale del Grande Presepe. Un'opera
            d'arte, unica nel genere, definita museo contadino all'aperto per la ricchezza di oggetti esposti, che ha
            reso famoso il nostro paese.
          </p>
          <p>
            Il presepe è la fedele ricostruzione dell'ambiente agreste e artigianale della civiltà contadina degli anni
            '40-'50 del 1900, in cui ogni anno rivive la Natività del Signore Gesù: le case, le botteghe, i mestieri e
            i tanti personaggi meccanizzati simulano perfettamente l'attività rappresentata, sollecitando la meraviglia
            e la curiosità dei visitatori. Vi sono angoli suggestivi, con animali veri, di fronte ai quali i bambini
            sgranano gli occhi, e la felicità arriva alle stelle quando le pecore si avvicinano per prendere il cibo
            dalle loro mani.
          </p>
          <p className="font-display text-[1.25rem] font-medium text-indaco">
            È la più bella tradizione natalizia dell'Area Nord.
          </p>
          <p>
            Basta varcare il cancello della villa e ci si ritrova immersi in un'atmosfera di pace e di serenità.
            Sembrano lontani i rumori del mondo esterno, con i suoi ritmi frenetici. Qui "si sente" davvero il Natale:
            nei volti delle persone che si incontrano, nei profumi dimenticati, nei sorrisi dei bimbi. Qui tutto è
            Natale!
          </p>
          <p>
            C'è Gesù che è presente ed è gioia, ed è annuncio di vita eterna per tutti gli uomini.
          </p>
        </div>
      </Sezione>

      <Sezione id="presepe-galleria" rubrica="Immagini" titolo="Galleria del presepe">
        <GalleriaFoto immagini={foto} titoloSezione="Grande Presepe" />
      </Sezione>
    </>
  );
}
