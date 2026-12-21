/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("stocks").del();
  await knex("stocks").insert([
    {
      id: 1,
      product: "パスタ",
      place: "shelf",
      amount: "7束",
      deadline: "2026/12/25",
      image_url: null,
    },
    {
      id: 2,
      product: "醤油",
      place: "shelf",
      amount: "500mL",
      deadline: "2027/2/15",
      image_url: null,
    },
    {
      id: 3,
      product: "こんにゃく",
      place: "refrigerator",
      amount: "1枚",
      deadline: "2027/1/2",
      image_url: null,
    },
    {
      id: 4,
      product: "人参",
      place: "refrigerator",
      amount: "2本",
      deadline: "2026/12/28",
      image_url: null,
    },
    {
      id: 5,
      product: "ごぼう",
      place: "shelf",
      amount: "1本",
      deadline: "2026/12/28",
      image_url: null,
    },
    {
      id: 6,
      product: "ホットケーキミックス",
      place: "shelf",
      amount: "600g",
      deadline: "2027/2/10",
      image_url: null,
    },
    {
      id: 7,
      product: "大根",
      place: "refrigerator",
      amount: "0.5本",
      deadline: "2026/12/22",
      image_url: null,
    },
    {
      id: 8,
      product: "豚バラ肉",
      place: "refrigerator",
      amount: "400g",
      deadline: "2026/12/25",
      image_url: null,
    },
    {
      id: 9,
      product: "パン粉",
      place: "shelf",
      amount: "200g",
      deadline: "2027/1/20",
      image_url: null,
    },
  ]);
};
