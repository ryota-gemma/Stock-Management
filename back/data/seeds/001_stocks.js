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
      amount: "1本(500mL)",
      deadline: "2027/2/15",
      image_url: null,
    },
    {
      id: 3,
      product: "牛乳",
      place: "refrigerator",
      amount: "1本(1L)",
      deadline: "2026/12/22",
      image_url: null,
    },
  ]);
};
