import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import BuyerDashboard from "./pages/BuyerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import Home from "./pages/Home";
import Wishlist from "./pages/wishlist";   // NEW PAGE

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/buyer-dashboard" element={<BuyerDashboard />} />

        <Route path="/seller-dashboard" element={<SellerDashboard />} />

        <Route path="/home" element={<Home />} />

        {/* BUYER WISHLIST */}
        <Route path="/wishlist" element={<Wishlist />} />

      </Routes>
    </Router>
  );
}

export default App;