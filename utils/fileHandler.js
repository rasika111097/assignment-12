const fs = require("fs");

// Read data
const readData = () => {
  const data = fs.readFileSync("data.json");
  return JSON.parse(data);
};

// Write data
const writeData = (data) => {
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));
};

module.exports = { readData, writeData };