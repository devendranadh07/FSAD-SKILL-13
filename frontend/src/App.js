
import React,{useEffect,useState} from "react";
import axios from "axios";

function App(){

 const [msg,setMsg] = useState("Loading...");

 useEffect(()=>{
  axios.get(process.env.REACT_APP_API_URL + "/message")
  .then(res=>setMsg(res.data))
  .catch(()=>setMsg("API error"));
 },[]);

 return(
  <div style={{textAlign:"center",marginTop:"50px"}}>
   <h1>Full Stack Deployment Demo</h1>
   <p>{msg}</p>
  </div>
 );
}

export default App;
