import Peca from "./peca";

function Campo(props) {
  return (
    <div
      className={`__campo ${props.nCampo % 2 === 0 ? "__preta" : "__branca"}`}
    >
      {/* {props.nCampo % 2 === 0 ? <Peca cor={1} /> : <Peca cor={2} />} */}
      {props.nCampo % 2 === 0 && props.nLinha < 4 ? <Peca cor={1} /> : null}
      {props.nCampo % 2 === 0 && props.nLinha > 5 ? <Peca cor={2} /> : null}
    </div>
  );
}

export default Campo;
