const mongoose=require('mongoose');

const FundSchema=new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
  },
  availableMargin:{
    type:Number,
    default:0
  },
  usedMargin:{
    type:Number,
    default:0
  },
  availableCash:{
    type:Number,
    default:0
  },
  openingBalance:{
    type:Number,
    default:0
  }
});

//Model
const FundModel=mongoose.model("Funds",FundSchema);

//Schema
module.exports=FundModel;