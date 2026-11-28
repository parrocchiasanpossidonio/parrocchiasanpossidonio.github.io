import { OrariCompatti } from "../components/Messe";
import { Intestazione } from "../components/ui";

export default function Orari() {
  return (
    <>
      <Intestazione numero="I" sezione="Celebrazioni" titolo="Orario delle celebrazioni" />
      <section className="contenitore">
        <div className="border-t-2 border-ink pt-6">
          <OrariCompatti />
        </div>
      </section>
    </>
  );
}
