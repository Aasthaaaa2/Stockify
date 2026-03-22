import { useContext, useState } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import GeneralContext from "./GeneralContext";

import "./SellActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const [stockQuantity,setStockQuantity]=useState(1);
  const [stockPrice,setStockPrice]=useState(0.0);
  const [productType,setProductType]=useState("CNC");

  const generalCtx=useContext(GeneralContext);

  const handleSellClick=async ()=>{
    try{
        const res = await axios.post("http://localhost:4000/newOrder",{
        name:uid,
        qty:Number(stockQuantity),
        price:Number(stockPrice),
        mode:"SELL",
        product: productType,
      },{
        withCredentials:true,
      });

      alert(res.data.message);

      generalCtx.closeSellWindow();

      window.location.reload();
    } catch(err){
      console.log("Full error:",err);

      alert(
        err?.response?.data?.message || "Transaction failed"
      );
    }
  }

  const handleCancelClick = () => {
    generalCtx.closeSellWindow();
  };
  
  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input type="number" name="qty" id="qty" onChange={(e)=>setStockQuantity(e.target.value)} value={stockQuantity}/>
          </fieldset>
          {/* <fieldset>
            <legend>Price</legend>
            <input type="number" name="price" id="price" steps="0.05" onChange={(e)=>setStockPrice(e.target.value)} value={stockPrice}/>
          </fieldset> */}
          <fieldset>
            <select value={productType} onChange={(e)=> setProductType(e.target.value)}>
              <option>Products</option>
              <option value="CNC">CNC</option>
              <option value="MIS">MIS</option>
            </select>
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required &#8377;{(stockQuantity * stockPrice).toFixed(2)}</span>
        <div>
          <button className="btn btn-red" onClick={handleSellClick}>Sell</button>
          <button to="" className="btn btn-grey" onClick={handleCancelClick}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default SellActionWindow;
