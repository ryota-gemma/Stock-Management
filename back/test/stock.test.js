const { expect } = require("chai");
const app = require("../server.js");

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
    const res = await fetch("http://localhost:3010/stocks");
    const data = await res.json();

    expect(res.status).to.equal(200);
    expect(data).to.be.an("array");
  });
});
