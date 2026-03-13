import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin=(e)=>{

e.preventDefault();

const role = localStorage.getItem("role");

if(role==="buyer"){
navigate("/buyer-dashboard")
}
else if(role==="seller"){
navigate("/seller-dashboard")
}
else{
alert("Please register first")
}

}

return(

<div
style={{
height:"100vh",
backgroundImage:"url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')",
backgroundSize:"cover",
backgroundPosition:"center",
display:"flex",
justifyContent:"center",
alignItems:"center",
position:"relative"
}}
>

{/* DARK OVERLAY */}

<div
style={{
position:"absolute",
width:"100%",
height:"100%",
background:"rgba(0,0,0,0.5)"
}}
></div>

{/* TITLE ON IMAGE */}

<h1
style={{
position:"absolute",
top:"40px",
color:"white",
fontSize:"40px",
fontWeight:"bold",
zIndex:2
}}
>
AI Real Estate
</h1>

{/* LOGIN CARD */}

<div
style={{
position:"relative",
width:"350px",
background:"rgba(255,255,255,0.95)",
padding:"40px",
borderRadius:"10px",
boxShadow:"0 10px 30px rgba(0,0,0,0.3)",
zIndex:2
}}
>

<h2 style={{textAlign:"center",marginBottom:"25px"}}>
Login Page
</h2>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{
width:"100%",
padding:"10px",
marginBottom:"15px",
border:"1px solid #ccc",
borderRadius:"5px"
}}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{
width:"100%",
padding:"10px",
marginBottom:"20px",
border:"1px solid #ccc",
borderRadius:"5px"
}}
/>

<button
style={{
width:"100%",
padding:"10px",
background:"#2d6cdf",
color:"white",
border:"none",
borderRadius:"5px",
fontSize:"16px"
}}
>
Login
</button>

</form>

<p style={{textAlign:"center",marginTop:"20px"}}>

New User?{" "}

<span
onClick={()=>navigate("/register")}
style={{color:"#2d6cdf",cursor:"pointer"}}
>

Register

</span>

</p>

</div>

</div>

)

}

export default Login