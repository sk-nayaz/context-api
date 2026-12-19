import './App.css';
import Login from './components/Login';
import Profile from './components/Profile';
import SnowfallCursor from "./components/SnowfallCursor";
import { useState } from 'react';
import { themeContext } from './contexts/themeContext';
import {loginContext} from './contexts/loginContext';
function App() {
  const [showprofile,setShowprofile] = useState(false);
  const [username,setUsername] = useState("");
  const [theme,setTheme]=useState("light");

  const toggleTheme=()=>{
    setTheme((prev)=>(prev==="light"?"dark":"light"))
  }

  return (
    <themeContext.Provider value={{theme,setTheme}}>
      <loginContext.Provider value={{showprofile,username,setUsername,setShowprofile}}>
        <div className={`App ${theme}`}>
          <SnowfallCursor />
          <button onClick={toggleTheme}>
              Switch to {theme==="light"?"dark":"light"} Mode
          </button>
          {showprofile ? <Profile /> : <Login />}
        </div>
      </loginContext.Provider>
    </themeContext.Provider>
  );
}

export default App;
