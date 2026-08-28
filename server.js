require("dotenv").config();
console.log("MONGO_URI exists:", !!process.env.MONGO_URI);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// SERVE IMAGES
const path = require("path");

app.use(express.static(path.join(__dirname)));

// ROUTES
const cartRoutes = require("./routes/cartRoutes");

app.use("/api/cart", cartRoutes);
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    console.log("Database:", mongoose.connection.name);
  })
  .catch((err) => console.log(err));


app.listen(5000, () => {
  console.log("Server running on port 5000");
});