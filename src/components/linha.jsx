import Campo from "./campo";

function Linha(props) {
  const campos = Array.from({ length: 8 }, (_, i) => {
    if (props.nLinha % 2 === 0) return i + 1;
    else return i + 2;
  });

  return (
    <div className="__linha">
      {campos.map((i) => {
        return <Campo key={i} nCampo={i} nLinha={props.nLinha} />;
      })}
    </div>
  );
}

export default Linha;
