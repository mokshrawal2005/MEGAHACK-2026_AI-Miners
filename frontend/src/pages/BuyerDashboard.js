import React from "react";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";
import SearchBar from "../components/SearchBar";
import AIChatbot from "../components/AIChatbot";
import MapView from "../components/MapView";   // MAP IMPORT

const properties = [
  {
    id: 1,
    title: "2BHK Apartment",
    city: "Pune",
    price: "₹50,00,000",
    image:
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
  },
  {
    id: 2,
    title: "Luxury Villa",
    city: "Mumbai",
    price: "₹2,00,00,000",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    id: 3,
    title: "Modern Flat",
    city: "Bangalore",
    price: "₹80,00,000",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
  },
];

function BuyerDashboard() {
  return (
    <div>

      <Navbar />

      {/* SEARCH BAR */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <SearchBar />
      </div>

      {/* MAIN DASHBOARD */}
      <div style={{ display: "flex", height: "80vh" }}>

        {/* LEFT PROPERTY LIST */}
        <div
          style={{
            width: "40%",
            overflowY: "scroll",
            padding: "20px",
            borderRight: "1px solid #ccc",
            background: "#fafafa"
          }}
        >
          {properties.map((p) => (
            <PropertyCard property={p} key={p.id} />
          ))}
        </div>

        {/* RIGHT MAP */}
        <div
          style={{
            width: "60%",
            height: "100%"
          }}
        >
          <MapView />
        </div>

      </div>

      {/* AI CHATBOT BUTTON */}
      <AIChatbot />

    </div>
  );
}

export default BuyerDashboard; 