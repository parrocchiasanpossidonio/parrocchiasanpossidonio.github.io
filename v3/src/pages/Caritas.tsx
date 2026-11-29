import { GalleriaFoto } from "../components/Galleria";
import { Intestazione, Sezione } from "../components/ui";
import { gallerie } from "../data/site";

export default function Caritas() {
  const foto = gallerie["caritas"] ?? [];

  return (
    <>
      <Intestazione sezione="Servizio parrocchiale" titolo="Caritas">
        {/* <p>Centro di ascolto, accoglienza e sostegno della comunità parrocchiale.</p> */}
      </Intestazione>

      <Sezione id="caritas-orari" rubrica="Orari" titolo="Orari di apertura">
        <div className="max-w-[42ch] space-y-5">
          <dl className="border-y-2 border-ink">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 py-3.5">
              <dt className="font-bold">Sabato</dt>
              <dd className="orario text-[1.45rem]">10:00 – 12:00</dd>
            </div>
          </dl>
        </div>
      </Sezione>

      <Sezione id="caritas-immagini" rubrica="Immagini" titolo="Galleria">
        <GalleriaFoto immagini={foto} titoloSezione="Caritas" />
      </Sezione>
    </>
  );
}
