import { useState } from "react";
import "./Nav.scss";

import Success from "./Success";

function Nav() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = () => {
    if (email === "admin" && password === "admin12") {
      window.location.href = "/home";
    } else {
      alert("The information you have entered is invalid");
    }
  };
  return (
    <>
  
      <div className="left">
        <h2 className="logo">Good Shirt Botique</h2>
        <h1 className="welcome">Welcome back</h1>
        <input
          className="email"
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="email"
        />
        <br></br>
        <input
          className="word"
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
        />

        <p className="forgot">Forgot password</p>
        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
        <p className="sign">
          Dont have an account? <span>Sign up</span>
        </p>
      </div>
      <div className="right">
        <h2 className="right-title">Botique Management, Reimagined for You</h2>
        <p className="right-data">
          Effortlessly manage your boutique from inventory to customers—all in
          one place
        </p>
      </div>
    </>
  );
}
export default Nav;
