import { useEffect, useState } from "react";
import { StockShelf } from "./StockShelf";
import { StockRef } from "./StockRef";
import { InputProduct } from "./InputProduct";
import { Heading, Flex, Box } from "@chakra-ui/react";
import "./App.css";

function App() {
  console.log("App");
  const [stocks, setStocks] = useState([]);

  // GET 在庫を表示
  useEffect(() => {
    fetch("/stocks", {
      method: "GET",
    })
      .then((res) => res.json())
      .then((data) => setStocks(data))
      .catch((err) => {
        console.error("fetch エラー：", err);
      });
  }, []);

  const handleAddStock = (newStock) => {
    setStocks((prevStocks) => [...prevStocks, newStock]);
  };

  // DELETE 在庫から削除
  const handleDeleteStock = (deleteId) => {
    fetch(`/stocks/${deleteId}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((result) => {
        setStocks((prevStocks) =>
          prevStocks.filter((stock) => stock.id !== deleteId),
        );
      });
  };

  return (
    <Box className="app">
      <Heading as="h1" className="app__header">
        在庫管理アプリ
      </Heading>
      <Flex className="app__flex">
        <InputProduct onStockAdd={handleAddStock} />
        <StockShelf stocks={stocks} onStockDelete={handleDeleteStock} />
        <StockRef stocks={stocks} onStockDelete={handleDeleteStock} />
      </Flex>
    </Box>
  );
}

export default App;
