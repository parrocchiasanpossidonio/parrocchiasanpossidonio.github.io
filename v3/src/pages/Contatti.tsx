import { ElencoContatti } from "../components/ContattiSezione";
import { Intestazione } from "../components/ui";

export default function Contatti() {
  return (
    <>
      <Intestazione numero="IV" sezione="Recapiti" titolo="Contatti">
        <p>Recapiti parrocchiali e canali social della comunità.</p>
      </Intestazione>
      <section className="contenitore">
        <ElencoContatti />
      </section>
    </>
  );
}
