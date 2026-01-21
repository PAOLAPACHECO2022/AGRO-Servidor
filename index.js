const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const userRoute = require("./routes/user.route");
const productRoute = require("./routes/product.route");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

app.use("/users", userRoute);
app.use("/products", productRoute);

const db = "mongodb+srv://agro_product:Jd3fL1NDPEWnP3Bn@cluster0.4akt0ql.mongodb.net/reactdb?appName=Cluster0y";

mongoose.connect(db)
  .then(() => console.log("✅ MongoDB conectado"))
  .catch((err) => console.log("❌ Error:", err));

app.listen(4000, () => console.log("🚀 Servidor en puerto 4000"));

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).send(err.message);
});