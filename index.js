require("dotenv").config();

const express = require("express");
const app = express();
const port = process.env.PORT;
// port = 4000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/rahul", (req, res) => {
  res.send("hello ,you are on /rahul page");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
