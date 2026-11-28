import { ElencoEventi } from "../components/EventiLista";
import { Intestazione } from "../components/ui";

export default function Eventi() {
  return (
    <>
      <Intestazione numero="III" sezione="Appuntamenti" titolo="Eventi">
        <p>Incontri, iniziative e locandine della parrocchia. Clicca su un'anteprima per aprirla.</p>
      </Intestazione>
      <section className="contenitore">
        <ElencoEventi />
      </section>
    </>
  );
}
