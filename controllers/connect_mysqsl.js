const { db } = require("./Mysql");

const login = (req, res) => {
  const login = "SELECT * FROM login where email = ? and password = ?";
  const { email, password } = req.body;

  db.query(login, [email, password], (err, result) => {
    if (result.length > 0) {
      return res
        .status(200)
        .json({ status: "success", message: "login success" });
    } else {
      return res.json({ status: "error", message: "login failed" });
    }
  });
};

const signup = (req, res) => {
  const chack_email = "SELECT * FROM login where email = ?";
  const { email, password } = req.body;

  db.query(chack_email, [email], (err, result) => {
    if (result.length > 0) {
      return res.json({ status: "exists", message: "email already exist" });
    }

    const insertSql = "INSERT INTO login (email, password) VALUES (?, ?)";

    db.query(insertSql, [email, password], (err, result) => {});

    return res.json({ status: "success", message: "signup success" });
  });
};

module.exports = { login, signup };
