export function AmountNameInput({ amount, setAmount }) {
  return (
    <>
      <p>
        {"数/量："}
        <span>
          <input
            type="text"
            placeholder="数/量を記入"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          ></input>
        </span>
      </p>
    </>
  );
}
