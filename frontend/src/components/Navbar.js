import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

const navigate = useNavigate();
const role = localStorage.getItem("role");

return (

<div
style={{
background:"#0b1c2c",
color:"white",
padding:"15px 30px",
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}
>

<h2 style={{cursor:"pointer"}} onClick={()=>navigate("/")}>
AI Real Estate
</h2>

<div style={{display:"flex",gap:"20px"}}>

<span style={{cursor:"pointer"}} onClick={()=>navigate("/home")}>
Home
</span>

{/* BUYER MENU */}

{role === "buyer" && (
<span style={{cursor:"pointer"}} onClick={()=>navigate("/wishlist")}>
Wishlist
</span>
)}

{/* SELLER MENU */}

{role === "seller" && (
<span style={{cursor:"pointer"}} onClick={()=>navigate("/upload")}>
Upload Property
</span>
)}

<span style={{cursor:"pointer"}} onClick={()=>navigate("/")}>
Logout
</span>

</div>

</div>

)

}

export default Navbar