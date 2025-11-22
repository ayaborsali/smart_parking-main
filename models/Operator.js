const mongoose = require("mongoose");

const operatorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // pour plus tard tu peux hasher
  role: { type: String, default: "operator" },
});

module.exports = mongoose.model("Operator", operatorSchema);
