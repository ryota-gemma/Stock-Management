export function AmountNameInput({ amount, setAmount }) {
  return (
    <>
      <p>
        {"数又は量："}
        <span>
          <input
            type="text"
            placeholder="数又は量を記入"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          ></input>
        </span>
      </p>
    </>
  );
}
