const path = require("path");
const express = require("express");
const app = express();
const knexConfig = require("./knexfile");
const knex = require("knex");

const environment = process.env.NODE_ENV || "development";
const db = knex(knexConfig[environment]);
const PORT = process.env.PORT || 3005;

app.use(express.static(path.join(__dirname, "/public")));

app.use(express.json());

app.get("/stocks", async (req, res) => {
  try {
    const stocks = await knex("stocks").select("*");
    // console.log(stocks);

    res.status(200).send(stocks);
  } catch (err) {
    res.status(500).send("エラー発生");
  }
});

app.post("/stocks", async (req, res) => {
  const product = req.body.product;
  const place = req.body.place;
  const amount = req.body.amount;
  const deadline = req.body.deadline;
  const insertData = {
    product: product,
    place: place,
    amount: amount,
    deadline: deadline,
  };

  try {
    const [insertObj] = await knex("stocks").insert(insertData).returning("*");
    res.status(201).json(insertObj);
  } catch (err) {
    res.status(500).json({ error: "追加失敗🥲" });
  }
});

app.delete("/stocks/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await knex("stocks").where("id", id).delete();
    res.status(200).json({ message: "削除しました！" });
  } catch (err) {
    res.status(500).json({ message: "削除失敗😔" });
  }
});
// console.log(PORT);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
