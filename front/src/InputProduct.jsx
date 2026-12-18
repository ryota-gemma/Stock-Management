import { useState } from "react";
import { ProductNameInput } from "./ProductNameInput";
import { PlaceNameInput } from "./PlaceNameInput";
import { AmountNameInput } from "./AmountNameInput";
import { DeadlineDayInput } from "./DeadlineDayInput";
import { Button, Heading } from "@chakra-ui/react";

export function InputProduct({ onStockAdd }) {
  const [product, setProduct] = useState("");
  const [place, setPlace] = useState("");
  const [amount, setAmount] = useState("");
  const [deadline, setDeadline] = useState("");

  // POST 在庫に追加
  const handleAddButton = (e) => {
    // Formを送信した時にページのリロードを防ぐ
    e.preventDefault();

    // serverのapp.postに下記内容をrequestする
    fetch("/stocks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product: product,
        place: place,
        amount: amount,
        deadline: deadline,
      }),
    })
      // 送ったrequestのresponseを受け取る
      // 追加されたデータを配列の最後尾に追加（handleAddStock）
      .then((res) => res.json())
      .then((createdStock) => {
        console.log("在庫追加データ：", createdStock);
        onStockAdd(createdStock);
        setProduct("");
        setPlace("");
        setAmount("");
        setDeadline("");
      });
  };

  return (
    <form className="input__product" onSubmit={handleAddButton}>
      <Heading as="h3" className="input__header">
        新規追加
      </Heading>
      <div className="input__content">
        <ProductNameInput product={product} setProduct={setProduct} />
        <PlaceNameInput place={place} setPlace={setPlace} />
        <AmountNameInput amount={amount} setAmount={setAmount} />
        <DeadlineDayInput deadline={deadline} setDeadline={setDeadline} />
      </div>
      <Button className="input__button" type="submit">
        在庫に追加
      </Button>
    </form>
  );
}
