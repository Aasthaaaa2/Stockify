// const mongoose =require("mongoose");

// const HoldingSchema=new mongoose.Schema({
//   name:String,
//   qty:Number,
//   avg:Number,
//   price:Number,
//   net:String,
//   day:String,
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//   },
// });

// module.exports= HoldingSchema;

//Integrating the schema and model in the same file

const mongoose = require("mongoose");

//Schema
const HoldingSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  avg:Number,
  price: Number,
  net:String,
  day:String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

//Model 
const HoldingModel = mongoose.model("Holding", HoldingSchema);

//Export the model
module.exports = HoldingModel;