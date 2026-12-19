import React, { useContext } from "react";
import { loginContext } from "../contexts/loginContext";
function Login() {
    const {setUsername,setShowprofile}=useContext(loginContext);  return (
    <>
        <input
            type="text"
            placeholder="Username...."
            onChange={(event)=>{
                setUsername(event.target.value);
            }}
        />
        <input type="password" placeholder="Password..."/>
        <button
            onClick={()=>{
                setShowprofile(true);
            }}
        >
        Login
        </button>
    </>
  )
}

export default Login
