import { useEffect, useState } from "react";
import { StockShelf } from "./StockShelf";
import { StockRef } from "./StockRef";
import { InputProduct } from "./InputProduct";
import { SearchProduct } from "./SearchProduct";
import { Heading, Flex, Box } from "@chakra-ui/react";
import "./App.css";
import { SortProduct } from "./SortProduct";

function App() {
  console.log("App");
  const [stocks, setStocks] = useState([]);
  const [searchProduct, setSearchProduct] = useState("");

  const [sortByDeadline, isSortByDeadline] = useState(false);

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

  // search 機能
  // searchProductの初期値は""のため、何も入っていなければtrueで全て表示
  // 入力された場合のみ、この関数が実行
  const filterStocks = stocks.filter((stock) =>
    stock.product.includes(searchProduct),
  );

  // 賞味期限が近い順に並び変え
  // filterStock
  const sortStocks = [...filterStocks].sort((a, b) => {
    if (!sortByDeadline) return 0;

    const aDate = Date.parse(a.deadline);
    const bDate = Date.parse(b.deadline);

    return aDate - bDate;
  });

  const sortButton = () => isSortByDeadline((boo) => !boo);

  return (
    <Box className="app">
      <Heading as="h1" className="app__header">
        在庫管理アプリ
      </Heading>
      <Flex className="app__flex">
        <Box>
          <InputProduct onStockAdd={handleAddStock} />
          <SearchProduct
            searchProduct={searchProduct}
            setSearchProduct={setSearchProduct}
          />
          <SortProduct
            sortByDeadline={sortByDeadline}
            onButtonSort={sortButton}
          />
        </Box>
        <StockShelf stocks={sortStocks} onStockDelete={handleDeleteStock} />
        <StockRef stocks={sortStocks} onStockDelete={handleDeleteStock} />
      </Flex>
    </Box>
  );
}

export default App;
