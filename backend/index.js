require('dotenv').config();

const express=require("express");
const mongoose=require("mongoose");
const cookieParser = require("cookie-parser");
const bodyParser=require("body-parser");
const cors=require("cors");

const authRoute = require("./Routes/AuthRoute");

const HoldingModel=require("./schemas/HoldingSchema");
const PositionModel=require("./schemas/PositionSchema");
const OrderModel=require("./schemas/OrderSchema");
const UserModel=require("./models/UserModel");

const { verifyUser } = require("./middleware/VerifyUser");
const FundModel = require('./schemas/FundSchema');

const PORT=process.env.PORT || 4000;
const uri=process.env.MONGO_URL;

const app=express();

//Database connection
mongoose
  .connect(uri)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB error:", err));

//Middleware

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true,
}));
app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());

//Routes
app.use("/", authRoute);

// Fake Live Market Price Generator (±5%)
function generateLivePrice(basePrice) {
  const changePercent = (Math.random() - 0.5) * 0.1; 
  const newPrice = basePrice + (basePrice * changePercent);
  return Number(newPrice.toFixed(2));
}

// Base prices for your static stocks
const STOCK_BASE_PRICES = {
  INFY: 1555,
  ONGC: 116,
  TCS: 3194,
  KPITTECH: 266,
  QUICKHEAL: 308,
  WIPRO: 577,
  "M&M": 779,
  RELIANCE: 2112,
  HUL: 2500
};

app.get('/allHoldings',verifyUser,async(req,res)=>{
  const userId=req.user._id;
  let allHoldings=await HoldingModel.find({ userId });
  res.json(allHoldings);
  return allHoldings;
});

app.get("/allPositions",verifyUser,async(req,res)=>{
  const userId=req.user._id;
  let allPositions=await PositionModel.find({ userId });
  res.json(allPositions);
  return allPositions;
});

app.post("/newOrder", verifyUser, async (req, res) => {
  try {
    const userId = req.user._id;

    const userFunds = await FundModel.findOne({ userId });

    if (!userFunds) {
      return res.status(404).json({ message: "Funds not found" });
    }

    let { name, qty, mode, product } = req.body;

    qty = Number(qty);

    name=name.toUpperCase();
    const basePrice=STOCK_BASE_PRICES[name];

    if(!basePrice){
      return res.status(404).json({message:"Stock not found"});
    }

    const marketPrice=generateLivePrice(basePrice);

    console.log("Incoming body:", req.body);

    if (!Number.isFinite(qty) || qty<=0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    // Validate product first
    if (!["CNC", "MIS"].includes(product)) {
      return res.status(400).json({ message: "Invalid product type" });
    }

    // Validate mode
    if (!["BUY", "SELL"].includes(mode)) {
      return res.status(400).json({ message: "Invalid mode" });
    }

    /*  CNC  */

    if (product === "CNC") {

      // BUY
      if (mode === "BUY") {

        const totalCost = qty * marketPrice;

        if (userFunds.availableCash < totalCost) {
          return res.status(400).json({ message: "Insufficient funds" });
        }

        // Deduct funds
        userFunds.availableCash -= totalCost;
        userFunds.availableMargin -= totalCost;
        await userFunds.save();

        const existingHolding = await HoldingModel.findOne({ name, userId });

        if (existingHolding) {

          const totalQty = existingHolding.qty + qty;

          const newAvg =
            (existingHolding.qty * existingHolding.avg + qty * marketPrice) / totalQty;

          existingHolding.qty = totalQty;
          existingHolding.avg = newAvg;
          existingHolding.price = marketPrice;

          const totalInvestment = totalQty * newAvg;
          const currentValue = totalQty * marketPrice;
          const pnl = currentValue - totalInvestment;

          existingHolding.net =
            ((pnl / totalInvestment) * 100).toFixed(2) + "%";

          await existingHolding.save();

        } else {

          const newHolding = new HoldingModel({
            name,
            qty,
            avg: marketPrice,
            price: marketPrice,
            net: "0%",
            day: "0%",
            userId,
            product
          });

          await newHolding.save();
        }

        // Save order AFTER success
        await OrderModel.create({
          name,
          qty,
          price : marketPrice,
          mode,
          userId,
          product
        });

        return res.status(200).json({ message: "Stock bought successfully" });
      }

      // SELL
      if (mode === "SELL") {

        const holding = await HoldingModel.findOne({ name, userId });

        if (!holding) {
          return res.status(404).json({ message: "Stock not found" });
        }

        if (holding.qty < qty) {
          return res.status(409).json({ message: "Not enough shares" });
        }

        const totalReturn = qty * marketPrice;

        // Deduct shares first
        holding.qty -= qty;

        if (holding.qty === 0) {
          await HoldingModel.deleteOne({ name, userId });
        } else {

          const totalInvestment = holding.qty * holding.avg;
          const currValue = holding.qty * marketPrice;
          const pnl = currValue - totalInvestment;

          holding.price = marketPrice;
          holding.net =
            ((pnl / totalInvestment) * 100).toFixed(2) + "%";

          await holding.save();
        }

        // Add funds AFTER validation
        userFunds.availableCash += totalReturn;
        userFunds.availableMargin += totalReturn;
        await userFunds.save();

        // Save order AFTER success
        await OrderModel.create({
          name,
          qty,
          price : marketPrice,
          mode,
          userId,
          product
        });

        return res.status(200).json({ message: "Stock sold successfully" });
      }
    }

    /* MIS */

    else if (product === "MIS") {

      const existingPosition = await PositionModel.findOne({ name, userId });

      // BUY
      if (mode === "BUY") {

        if (existingPosition) {

          const totalQty = existingPosition.qty + qty;

          const newAvg =
            (existingPosition.qty * existingPosition.avg + qty * marketPrice) / totalQty;

          existingPosition.qty = totalQty;
          existingPosition.avg = newAvg;
          existingPosition.price = marketPrice;

          await existingPosition.save();

        } else {

          const newPosition = new PositionModel({
            name,
            qty,
            avg: marketPrice,
            price : marketPrice,
            userId,
            product
          });

          await newPosition.save();
        }

        await OrderModel.create({
          name,
          qty,
          price : marketPrice,
          mode,
          userId,
          product
        });

        return res.status(200).json({ message: "MIS order processed" });
      }

      // SELL
      if (mode === "SELL") {

        if (existingPosition) {

          if (existingPosition.qty < qty) {
            return res.status(400).json({ message: "Not enough quantity" });
          }

          existingPosition.qty -= qty;

          if (existingPosition.qty === 0) {
            await PositionModel.deleteOne({ name, userId });
          } else {
            await existingPosition.save();
          }

        } else {

          const newPosition = new PositionModel({
            name,
            qty: -qty,
            avg: marketPrice,
            price : marketPrice,
            userId,
            product
          });

          await newPosition.save();
        }

        await OrderModel.create({
          name,
          qty,
          price : marketPrice,
          mode,
          userId,
          product
        });

        return res.status(200).json({ message: "MIS order processed" });
      }
    }

    return res.status(400).json({ message: "Invalid request" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/allOrders", verifyUser, async (req, res) => {
  try {

    const userId = req.user._id;

    const orders = await OrderModel.find({ userId });

    res.json(orders);

  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/allUsers",async(req,res)=>{
  let allUsers=await UserModel.find({});
  res.json(allUsers);
  return allUsers;
});

app.get("/funds",verifyUser,async(req,res)=>{
  try{
    const userId=req.user._id;
    let funds=await FundModel.findOne({userId});

    if(!funds){
      return res.status(404).json({message:"Funds not found"});
    }
    res.json(funds);
    return funds;
  } catch(err){
    console.log(err);
    return res.status(500).json({message:"Server error"});
  }
});


//Server start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});