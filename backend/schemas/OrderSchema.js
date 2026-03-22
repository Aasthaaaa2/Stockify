// const mongoose = require("mongoose");

// const OrderSchema = new mongoose.Schema({
//   name: String,
//   qty: Number,
//   price: Number,
//   mode: String,
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },

// });

// module.exports = OrderSchema;

//Integrating the schema and model in the same file

const mongoose = require("mongoose");

//Schema
const OrderSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
  product: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//Model 
const OrderModel = mongoose.model("Order", OrderSchema);

//Export the model
module.exports = OrderModel;

