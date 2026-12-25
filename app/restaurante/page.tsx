import { Nome } from "./azulejos";
import { Cardapio } from "./cardapio-interativo";

export default function Page() {
  return (
    <div className="lg:mx-auto lg:grid lg:max-w-[90rem] lg:grid-cols-[22rem_minmax(0,1fr)]">
      <Cardapio
        nome={
          <h1>
            <Nome className="grid-cols-8 lg:grid-cols-4" />
          </h1>
        }
      />
    </div>
  );
}
