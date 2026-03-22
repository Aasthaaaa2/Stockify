import { useState } from "react";
// import { positions } from "../data/data.js";
import { useEffect } from "react";
import axios from "axios";
import VerticalGraph from "./VerticalGraph";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/allPositions", {
        withCredentials: true,
      })
      .then((res) => {
        setAllPositions(res.data);
      });
  }, []);

  const labels = allPositions.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allPositions.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {allPositions.map((stock, index) => {
            const pnl = (stock.price - stock.avg) * stock.qty;
            const profClass = pnl >= 0 ? "profit" : "loss";
            const changePercent = ((stock.price - stock.avg) / stock.avg) * 100;

            const dayClass = changePercent >= 0 ? "profit" : "loss";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profClass}>{pnl.toFixed(2)}</td>
                <td className={dayClass}>{changePercent.toFixed(2)}%</td>
              </tr>
            );
          })}
        </table>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Positions;
