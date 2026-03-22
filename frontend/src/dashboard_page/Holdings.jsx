import { useState } from "react";
// import { holdings } from "../data/data.js";
import { useEffect } from "react";
import axios from "axios";
import VerticalGraph from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/allHoldings", {
        withCredentials: true,
      })
      .then((res) => {
        setAllHoldings(res.data);
      });
  }, []);

  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Calculate totals
  let totalInvestment = 0;
  let totalCurrentValue = 0;

  allHoldings.forEach((stock) => {
    totalInvestment += stock.qty * stock.avg;
    totalCurrentValue += stock.qty * stock.price;
  });

  let totalPL = totalCurrentValue - totalInvestment;

  let totalPLPercent = totalInvestment
    ? ((totalPL / totalInvestment) * 100).toFixed(2)
    : 0;

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. Cost</th>
            <th>LTP</th>
            <th>Cur. Val</th>
            <th>P&L</th>
            <th>Net Chg.</th>
            <th>Day Chg.</th>
          </tr>

          {allHoldings.map((stock, index) => {
            const currValue = stock.price * stock.qty;
            const isProfit = currValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{currValue.toFixed(2)}</td>
                <td className={profClass}>
                  {(currValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>

        <div className="row">
          <div className="col">
            <h5>
              <span>{totalInvestment.toFixed(2)}</span>{" "}
            </h5>
            <p className="fs-5">Total investment</p>
          </div>
          <div className="col">
            <h5>
              <span>{totalCurrentValue.toFixed(2)}</span>{" "}
            </h5>
            <p className="fs-5">Current value</p>
          </div>
          <div className="col">
            <h5 className={totalPL >= 0 ? "profit" : "loss"}>
              {totalPL.toFixed(2)}{" "}
              <small className="fs-6">
                {totalPL >= 0 ? "+" : ""}
                {totalPLPercent}%
              </small>
            </h5>
          </div>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
