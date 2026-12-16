const path = require("path");
const express = require("express");
const app = express();
const knexConfig = require("./knexfile");
const knex = require("knex")(knexConfig.development);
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
// console.log(PORT);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
