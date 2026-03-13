import React, { useState } from "react";

function PropertyCard({ property }) {

const [saved,setSaved] = useState(false);

const handleWishlist = () => {

setSaved(!saved);

}

return (
<div
style={{
display: "flex",
marginBottom: "20px",
background: "white",
borderRadius: "8px",
boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
overflow: "hidden",
}}
>

<img
src={property.image}
alt="house"
style={{ width: "120px", height: "100px", objectFit: "cover" }}
/>

<div style={{ padding: "10px", flex:1 }}>

<h3>{property.title}</h3>

<p>{property.city}</p>

<p style={{ color: "#2d6cdf", fontWeight: "bold" }}>
{property.price}
</p>

<div style={{display:"flex",gap:"10px"}}>

<button
style={{
background: "#2d6cdf",
color: "white",
border: "none",
padding: "5px 10px",
borderRadius: "4px",
cursor:"pointer"
}}
>
View Details
</button>

{/* WISHLIST BUTTON */}

<button
onClick={handleWishlist}
style={{
background: saved ? "#ff4d4d" : "#eee",
color: saved ? "white" : "black",
border: "none",
padding: "5px 10px",
borderRadius: "4px",
cursor:"pointer"
}}
>

{saved ? "❤️ Saved" : "♡ Wishlist"}

</button>

</div>

</div>

</div>
);
}

export default PropertyCard;