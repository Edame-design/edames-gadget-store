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

console.log("MONGO_URI exists:", !!process.env.MONGO_URI);

if (process.env.MONGO_URI) {
  console.log(
    "MongoDB host:",
    process.env.MONGO_URI.split("@")[1]?.split("/")[0]
  );

  console.log(
    "MongoDB database:",
    process.env.MONGO_URI.split("/").pop()?.split("?")[0]
  );
}

mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000
  })
  .then(() => {
    console.log("MongoDB Connected");
    console.log("Database:", mongoose.connection.name);
  })
  .catch((err) => {
    console.error("MongoDB CONNECTION FAILED");
    console.error("Error:", err.message);
  });

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});