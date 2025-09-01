const { Client } = require("pg");

const Connection = new Client({
  host: process.env.Host,
  user: process.env.User,
  password:process.env.Password,
  database: process.env.Database,
  port: process.env.Port,
});

Connection.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.stack);
  } else {
    console.log("✅ Database connected successfully");
  }
});

module.exports = Connection;
