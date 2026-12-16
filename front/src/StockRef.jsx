export function StockRef({ stocks }) {
  const refArray = stocks.filter((stock) => stock.place === "refrigerator");
  return (
    <div>
      <h3>冷蔵庫</h3>
      {refArray.map((stock) => {
        return (
          <div key={stock.id}>
            <p>{`食品：${stock.product}`}</p>
            <p>{`数又は量：${stock.amount}`}</p>
            <p>{`賞味期限：${stock.deadline ? stock.deadline.split("T")[0] : ""}`}</p>
          </div>
        );
      })}
    </div>
  );
}
