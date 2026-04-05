const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Admin",
  database: "login_flutter",
});

module.exports = { db };
