export function StockShelf({ stocks }) {
  const shelfArray = stocks.filter((stock) => stock.place === "shelf");
  return (
    <div>
      <h3>食品棚</h3>
      {shelfArray.map((stock) => {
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
