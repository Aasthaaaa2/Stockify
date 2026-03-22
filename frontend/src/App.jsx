import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Layout from "./Layout";

// Landing pages
import HomePage from "./landing_page/home/HomePage";
import Login from "./landing_page/auth/Login";
import Signup from "./landing_page/auth/Signup";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";

// Dashboard
import DashboardHome from "./dashboard_page/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing pages with Navbar + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Route>

        {/* Dashboard WITHOUT Navbar/Footer */}
        <Route path="/dashboard/*" element={<DashboardHome />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;