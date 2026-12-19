import React, { useContext } from "react";
import { loginContext } from "../contexts/loginContext";
import { themeContext } from "../contexts/themeContext";
function Profile() {
  const { username,setUsername,setShowprofile } = useContext(loginContext);
  const {theme}=useContext(themeContext)
    
  const handleLogout=()=>{
      setUsername("");
      setShowprofile(false);
  };

  return (
    <>
      <h1>Profile</h1>
      <h2>Username: {username}</h2><p>Current theme: {theme}</p>
      <button onClick={handleLogout}>LOGOUT</button>
    </>
  );
}

export default Profile;