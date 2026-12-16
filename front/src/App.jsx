import "./App.css";
import { useEffect, useState } from "react";
import { StockShelf } from "./StockShelf";
import { StockRef } from "./StockRef";

function App() {
  console.log("App");
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    fetch("/stocks")
      .then((res) => res.json())
      .then((data) => setStocks(data))
      .catch((err) => {
        console.error("fetch エラー：", err);
      });
  }, []);

  return (
    <div className="stock__app">
      <h1>在庫管理アプリ</h1>
      <StockShelf stocks={stocks} />
      <StockRef stocks={stocks} />
    </div>
  );
}

export default App;
