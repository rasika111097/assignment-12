const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const supplierRoutes = require("./routes/supplierRoutes");

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/suppliers", supplierRoutes);

// Root
app.get("/", (req, res) => {
  res.send("Inventory API Running");
});

//http://localhost:5000/api/products
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
