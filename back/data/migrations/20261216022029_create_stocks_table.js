/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("stocks", (table) => {
    table.increments("id").primary();
    table.string("product", 100).notNullable();
    table.string("place", 100).notNullable();
    table.string("amount", 100).notNullable();
    table.date("deadline");
    table.string("image_url", 255);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("stocks");
};
