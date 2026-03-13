const API_URL="http://localhost:5000";

export const getProperties=async()=>{

const res = await fetch(`${API_URL}/properties`);

return res.json();

};