import axios from "axios";
import { useEffect, useState } from "react";

const Summary = () => {
  const [username, setUsername] = useState("");
  const [allHoldings, setAllHoldings] = useState([]);
  const [funds,setFunds]=useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:4000/allHoldings", {
        withCredentials: true,
      })
      .then((res) => {
        setAllHoldings(res.data);
      });
  }, []);

  useEffect(()=>{
    axios.get("http://localhost:4000/funds",{
      withCredentials:true,
    })
    .then((res)=>{
      setFunds(res.data);
    })
  },[]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/verify", {
        withCredentials: true,
      })
      .then((res) => {
        if (res.data.status) {
          setUsername(res.data.user); // username from backend
        } else {
          // Not logged in → redirect
          window.location.href = "http://localhost:5173/login";
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  if (!funds) {
    return <p>Loading...</p>;
  }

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
      <div className="username">
        <h6>Hi, {username}</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <p className="fs-2">₹{funds.availableMargin.toFixed(2)}</p>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Available cash <span>₹{funds.availableCash.toFixed(2)}</span>
            </p>
            <p>
               Opening balance <span>₹{funds.openingBalance.toFixed(2)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={totalPL >= 0 ? "profit" : "loss"}>
              {totalPL.toFixed(2)}{" "}
              <small>
                {totalPL >= 0 ? "+" : ""}
                {totalPLPercent}%
              </small>
            </h3>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{totalCurrentValue.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{totalInvestment.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
