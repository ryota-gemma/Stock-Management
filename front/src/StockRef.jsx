import { Button, Heading, Image } from "@chakra-ui/react";

export function StockRef({ stocks, onStockDelete }) {
  const refArray = stocks.filter((stock) => stock.place === "refrigerator");
  return (
    <div className="stock__part">
      <Heading as="h3" className="stock__header">
        冷蔵庫
      </Heading>
      <Image className="stock__img" src="/img/Ref.webp" alt="冷蔵庫"></Image>
      <div className="stock__list">
        {refArray.map((stock) => {
          return (
            <div key={stock.id} className="stock__item">
              <div className="stock__item__info">
                <p className="stock__item__product">{`食品：${stock.product}`}</p>
                <p className="stock__item__elem">{`数/量：${stock.amount}`}</p>
                <p className="stock__item__elem">{`賞味期限：${stock.deadline ? stock.deadline.split("T")[0] : ""}`}</p>
              </div>
              <Button
                className="stock__delete__button"
                type="button"
                onClick={() => onStockDelete(stock.id)}
              >
                削除
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
