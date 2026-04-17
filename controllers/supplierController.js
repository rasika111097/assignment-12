const { readData, writeData } = require("../utils/fileHandler");

exports.createSupplier = (req, res) => {
  const data = readData();

  const newSupplier = {
    id: Date.now().toString(),
    ...req.body
  };

  data.suppliers.push(newSupplier);
  writeData(data);

  res.json(newSupplier);
};

exports.getSuppliers = (req, res) => {
  const data = readData();
  res.json(data.suppliers);
};