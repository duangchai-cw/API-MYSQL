const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.use(express.json());

const fs = require("fs");

fs.readdirSync("./router").map((r) => {
  app.use("/api", require("./router/" + r));
});

app.listen(3000);
{
  console.log("server start");
}
