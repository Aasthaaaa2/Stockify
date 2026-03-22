const mongoose = require("mongoose");

//Schema
const PositionSchema = new mongoose.Schema({
  product:String,
  name: String,
  qty: Number,
  avg:Number,
  price: Number,
  net:String,
  day:String,
  isLoss:Boolean,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

//Model 
const PositionModel = mongoose.model("Position", PositionSchema);

//Export the model
module.exports = PositionModel;