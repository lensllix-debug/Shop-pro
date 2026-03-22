const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const FILE = "orders.json";

app.post("/order", (req, res) => {
  const orders = JSON.parse(fs.readFileSync(FILE));
  orders.push({ id: Date.now(), data: req.body });

  fs.writeFileSync(FILE, JSON.stringify(orders, null, 2));
  res.send({ success: true });
});

app.get("/orders", (req, res) => {
  const orders = JSON.parse(fs.readFileSync(FILE));
  res.json(orders);
});

app.listen(3000, () => console.log("http://localhost:3000"));