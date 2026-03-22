import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import VerticalGraph from "./VerticalGraph";

const Funds = () => {
  const [funds, setFunds] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:4000/funds", {
        withCredentials: true,
      })
      .then((res) => {
        setFunds(res.data);
      });
  }, []);

  if (!funds) {
    return <p>Loading...</p>;
  }

  const labels = [
    "Available Margin",
    "Available Cash",
    "Opening Balance"
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Funds Overview",
        data: [
          funds.availableMargin,
          funds.availableCash,
          funds.openingBalance,
        ],
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <div className="fund-card">
        <div className="card-item">
          <p>Available Margin</p>
          <h2>₹{funds.availableMargin}</h2>
        </div>

        <div className="card-item">
          <p>Available Cash</p>
          <h2>₹{funds.availableCash}</h2>
        </div>

        <div className="card-item">
          <p>Opening Balance</p>
          <h2>₹{funds.openingBalance}</h2>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Funds;
