export function ProductNameInput({ product, setProduct }) {
  return (
    <>
      <p>
        {"食品名："}
        <span>
          <input
            type="text"
            placeholder="食品名を記入"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
          ></input>
        </span>
      </p>
    </>
  );
}
