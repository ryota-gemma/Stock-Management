import { Button, Heading, Image } from "@chakra-ui/react";

export function StockRef({ stocks, onStockDelete }) {
  const refArray = stocks.filter((stock) => stock.place === "refrigerator");
  return (
    <div>
      <Heading as="h3">冷蔵庫</Heading>
      <Image src="../public/img/Ref.webp" alt="冷蔵庫" width="75%"></Image>
      {refArray.map((stock) => {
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
