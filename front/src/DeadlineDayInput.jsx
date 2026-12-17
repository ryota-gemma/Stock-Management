export function DeadlineDayInput({ deadline, setDeadline }) {
  return (
    <>
      <p>
        {"賞味期限："}
        <span>
          <input
            type="date"
            placeholder="賞味期限を記入"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          ></input>
        </span>
      </p>
    </>
  );
}
