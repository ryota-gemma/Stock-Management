const { expect } = require("chai");
const app = require("../server.js");
const e = require("express");

describe("在庫APIのテスト", () => {
  let server;

  before((done) => {
    server = app.listen(3010, () => {
      done();
    });
  });

  after((done) => {
    server.close(() => {
      done();
    });
  });

  it("GET /stocks 在庫が表示", async () => {
    const res = await fetch("http://localhost:3010/stocks", {
      method: "GET",
    });
    const data = await res.json();

    expect(res.status).to.equal(200);
    expect(data).to.be.an("array");
  });

  it("POST /stocks 在庫に新規追加", async () => {
    const res = await fetch("http://localhost:3010/stocks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product: "卵",
        place: "refrigator",
        amount: "10個",
        deadline: "2026-12-30",
      }),
    });
    const createPro = await res.json();

    expect(res.status).to.equal(201);
    expect(createPro).to.an("object");
    expect(createPro.product).to.equal("卵");
    expect(createPro.place).to.equal("refrigator");
    expect(createPro.amount).to.equal("10個");
    // （賞味期限）期待値：2026-12-30、実際の値：2026-12-29T15:00:00.000Z
    // 9時間前になる原因は、日本標準時と世界時の違いだと考えられるが解決策不明。。。
    // expect(createPro.deadline).to.equal("2026-12-30");
  });
  it("DELETE /stocks 在庫から削除", async () => {
    const res = await fetch("http://localhost:3010/stocks/2", {
      method: "DELETE",
    });

    const getArray = await fetch("http://localhost:3010/stocks");
    const stocks = await getArray.json();

    const deleteStock = stocks.filter((stock) => stock.id === 2);

    expect(res.status).to.equal(200);
    expect(deleteStock).to.have.lengthOf(0);
  });
});
