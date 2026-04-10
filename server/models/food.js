const mongoose = require("mongoose");

const FoodSchema = new mongoose.Schema({
  food: String,
  calories: Number
});

module.exports = mongoose.model("Food", FoodSchema);