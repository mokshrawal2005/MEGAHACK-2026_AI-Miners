import React, { useState } from "react";

function AIChatbot(){

const [open,setOpen] = useState(false);
const [message,setMessage] = useState("");

return(

<div>

{/* FLOATING AI BUTTON */}

<button
onClick={()=>setOpen(!open)}
style={{
position:"fixed",
bottom:"30px",
right:"30px",
background:"#2d6cdf",
color:"white",
border:"none",
padding:"15px",
borderRadius:"50%",
fontSize:"18px",
cursor:"pointer",
boxShadow:"0 4px 10px rgba(0,0,0,0.3)"
}}
>

🤖

</button>

{/* CHATBOX */}

{open && (

<div
style={{
position:"fixed",
bottom:"90px",
right:"30px",
width:"300px",
background:"white",
borderRadius:"10px",
boxShadow:"0 5px 20px rgba(0,0,0,0.2)",
padding:"15px"
}}
>

<h3>AI Assistant</h3>

<p style={{fontSize:"14px"}}>
Ask me about properties
</p>

<input
placeholder="Ask something..."
value={message}
onChange={(e)=>setMessage(e.target.value)}
style={{
width:"100%",
padding:"8px",
marginTop:"10px",
border:"1px solid #ccc",
borderRadius:"5px"
}}
/>

<button
style={{
marginTop:"10px",
width:"100%",
background:"#2d6cdf",
color:"white",
border:"none",
padding:"8px",
borderRadius:"5px"
}}
>
Send
</button>

</div>

)}

</div>

)

}

export default AIChatbot