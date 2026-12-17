import { Button, Heading, Image } from "@chakra-ui/react";

export function StockShelf({ stocks, onStockDelete }) {
  const shelfArray = stocks.filter((stock) => stock.place === "shelf");
  return (
    <div>
      <Heading as="h3">食品棚</Heading>
      <Image src="../public/img/Shelf.webp" alt="食品棚" width="75%"></Image>
      {shelfArray.map((stock) => {
        return (
          <div key={stock.id}>
            <p>{`食品：${stock.product}`}</p>
            <p>{`数又は量：${stock.amount}`}</p>
            <p>{`賞味期限：${stock.deadline ? stock.deadline.split("T")[0] : ""}`}</p>
            <Button
              color="black"
              bgColor="gray"
              type="button"
              onClick={() => onStockDelete(stock.id)}
            >
              削除
            </Button>
          </div>
        );
      })}
    </div>
  );
}
