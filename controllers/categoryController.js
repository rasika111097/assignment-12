const { readData, writeData } = require("../utils/fileHandler");

exports.createCategory = (req, res) => {
  const data = readData();

  const newCategory = {
    id: Date.now().toString(),
    name: req.body.name
  };

  data.categories.push(newCategory);
  writeData(data);

  res.json(newCategory);
};

exports.getCategories = (req, res) => {
  const data = readData();
  res.json(data.categories);
};