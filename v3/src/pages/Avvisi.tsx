import { ElencoAvvisi } from "../components/Bacheca";
import { Intestazione } from "../components/ui";

export default function Avvisi() {
  return (
    <>
      <Intestazione numero="II" sezione="Bacheca" titolo="Avvisi">
        <p>Seleziona un avviso per ingrandirlo e leggerlo nel dettaglio.</p>
      </Intestazione>
      <section className="contenitore">
        <ElencoAvvisi />
      </section>
    </>
  );
}
