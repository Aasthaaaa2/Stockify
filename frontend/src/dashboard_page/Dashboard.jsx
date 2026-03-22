import { Route, Routes } from "react-router-dom";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";
import { useEffect } from "react";
import axios from "axios";



const Dashboard = () => {
  useEffect(() => {
  axios.get("http://localhost:4000/verify", {
    withCredentials: true,
  })
  .then(res => {
    if (!res.data.status) {
      wwindow.location.href = "/login";
    }
  })
  .catch(() => {
    window.location.href = "/login";
  });
  }, []);
  
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route path="/" element={<Summary />} />
          <Route path="orders" element={<Orders />} />
          <Route path="holdings" element={<Holdings />} />
          <Route path="positions" element={<Positions />} />
          <Route path="funds" element={<Funds />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;