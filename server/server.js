const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Food = require("./models/food");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/calorieTracker")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


// GET foods
app.get("/foods", async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
});


// ADD food
// app.post("/add", async (req, res) => {

//   const newFood = new Food({
//     food: req.body.food,
//     calories: req.body.calories
//   });
app.post("/foods", async (req, res) => {
    console.log("Request received:", req.body);
  
    const food = new Food(req.body);
    await food.save();
  
    res.json(food);

//   const savedFood = await newFood.save();
//   res.json(savedFood);

});


// DELETE one
app.delete("/delete/:id", async (req, res) => {

  await Food.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });

});


// RESET all
app.delete("/reset", async (req, res) => {

  await Food.deleteMany({});
  res.json({ message: "All foods deleted" });

});


app.listen(5000, () =>
  console.log("Server running on port 5000")
);