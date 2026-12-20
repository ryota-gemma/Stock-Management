require("dotenv").config();

// console.log(process.env.DB_USER);
// console.log(process.env.DB_NAME);

module.exports = {
  // 開発環境
  development: {
    client: "pg",
    connection: {
      user: process.env.DB_USER || "user",
      database: process.env.DB_NAME || "stock",
    },
    migrations: {
      directory: "./data/migrations",
    },
    seeds: { directory: "./data/seeds" },
  },
  // 本番環境
  production: {
    client: "pg",
    connection: process.env.DATABASE_URL
      ? {
          connectionString: process.env.DATABASE_URL,
          ssl: { rejectUnauthorized: false },
        }
      : {
          user: process.env.DB_USER || "user",
          database: process.env.DB_NAME || "stock",
        },
    migrations: {
      directory: "./data/migrations",
    },
    seeds: { directory: "./data/seeds" },
  },
};
