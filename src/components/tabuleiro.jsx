import Linha from "./linha";

function Tabuleiro() {
  const linhas = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <div className="__tabuleiro">
      {linhas.map((i) => {
        return <Linha key={i} nLinha={i} />;
      })}
    </div>
  );
}

export default Tabuleiro;
