import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);

  // useEffect(()=>{
  //   axios.get("http://localhost:4000/allOrders").then((res)=>{
  //     setAllOrders(res.data);
  //   });
  // },[]);

  useEffect(() => {

    // axios
    //   .get(`http://localhost:4000/allOrders/${email}`)
    //   .then((res) => {
    //     setAllOrders(res.data);
    //   })

    axios
      .get("http://localhost:4000/allOrders", {
        withCredentials: true,
      })
      .then((res) => {
        setAllOrders(res.data);
      })

      .catch((err) => {
        console.log(err);
        alert("Please Login again!");
      });
        
  }, []);

  return (
    <div className="orders">
      <h3 className="title">Orders ({allOrders.length})</h3>

      {allOrders.length > 0 ? (
        <div className="order-table">
          <table>
            <tr>
              <th>Name</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Mode</th>
            </tr>

            {allOrders.map((stock, index) => {
              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.price}</td>
                  <td>{stock.mode}</td>
                </tr>
              );
            })}
          </table>
        </div>
      ) : (
        <>
          <p>You haven't placed any orders today</p>
          <Link to={"/dashboard"} className="btn">
            Get started
          </Link>
        </>
      )}
    </div>
  );
};

export default Orders;
