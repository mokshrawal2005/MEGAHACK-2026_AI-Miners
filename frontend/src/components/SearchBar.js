import React from "react";

function SearchBar() {
  return (
    <div>

      <input
        placeholder="Search city, area or locality"
        style={{
          width: "300px",
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          marginRight:"10px"
        }}
      />

      <button
        style={{
          padding: "8px 15px",
          background: "#2d6cdf",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Search
      </button>

    </div>
  );
}

export default SearchBar;