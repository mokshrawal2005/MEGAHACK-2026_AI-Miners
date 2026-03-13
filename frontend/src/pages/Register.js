import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("buyer");

  const handleRegister = (e) => {

    e.preventDefault();

    localStorage.setItem("role",role);

    if(role === "buyer"){
      navigate("/buyer-dashboard");
    }else{
      navigate("/seller-dashboard");
    }

  };

  return (

    <div>

      <h2>Register</h2>

      <form onSubmit={handleRegister}>

        <input
          placeholder="Name"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <select onChange={(e)=>setRole(e.target.value)}>

          <option value="buyer">Buyer</option>

          <option value="seller">Seller / Broker</option>

        </select>

        <button type="submit">Register</button>

      </form>

    </div>

  );
}

export default Register;