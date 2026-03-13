import React from "react";
import Navbar from "../components/Navbar";

function SellerDashboard() {
  return (
    <div>

      <Navbar />

      <div style={{padding:"30px"}}>

        <h2>Seller Dashboard</h2>

        <div style={{marginTop:"20px"}}>

          <button
            style={{
              background:"#2d6cdf",
              color:"white",
              padding:"10px 20px",
              border:"none",
              borderRadius:"5px"
            }}
          >
            Upload Property
          </button>

        </div>

      </div>

    </div>
  );
}

export default SellerDashboard;