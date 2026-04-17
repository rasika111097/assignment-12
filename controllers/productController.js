const { readData, writeData } = require("../utils/fileHandler");

// Create Product
//http://localhost:5000/api/products

exports.createProduct = (req, res) => {
  const data = readData();

  const newProduct = {
    id: Date.now().toString(),
    ...req.body
  };

  data.products.push(newProduct);
  writeData(data);

  res.json(newProduct);
};

// Get All

//http://localhost:5000/api/products
exports.getProducts = (req, res) => {
  const data = readData();
  res.json(data.products);
};

// Get One
exports.getProduct = (req, res) => {
  const data = readData();
  const product = data.products.find(p => p.id === req.params.id);
  res.json(product);
};

// Update
//http://localhost:5000/api/products/:id
exports.updateProduct = (req, res) => {
  const data = readData();
  const index = data.products.findIndex(p => p.id === req.params.id);

  if (index !== -1) {
    data.products[index] = { ...data.products[index], ...req.body };
    writeData(data);
    res.json(data.products[index]);
  } else {
    res.status(404).json({ message: "Not Found" });
  }
};

// Delete
//http://localhost:5000/api/products/:id
exports.deleteProduct = (req, res) => {
  const data = readData();
  data.products = data.products.filter(p => p.id !== req.params.id);

  writeData(data);
  res.json({ message: "Deleted" });
};