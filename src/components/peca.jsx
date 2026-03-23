function Peca(props) {
  return (
    <div
      className={`__peca ${props.cor % 2 === 0 ? "__preta" : "__branca"}`}
    ></div>
  );
}

export default Peca;
