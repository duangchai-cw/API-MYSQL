const express = require("express");
const app = express();

const { login, signup } = require("../controllers/connect_mysqsl");

// app.get("/test", connectDB);
app.post("/login", login);
app.post("/signup", signup);

module.exports = app;
