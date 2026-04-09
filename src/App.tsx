import React from "react";
import logo from "./download.webp";
import "./App.scss";

function App() {
  return (
    <>
      <nav className="nav">
        <div className="logo">
          <img src={logo} alt="logo" className="logo-pic" />
          <span>Good Shirt Inc</span>
        </div>

        <div className="links">
          <a href="https://ugandawildlife.org/">Features</a>
          <a href="https://ura.go.ug/en/">Pricing</a></div>

          <div className="actions">
            <button className="login">Login</button>
            <button className="start">Start Now</button>
          </div>
        
      </nav>
    </>
  );
}

export default App;
