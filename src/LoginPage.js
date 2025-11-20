import React, { useState } from "react";
import "./LoginPage.css";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier || !password) {
      setMsg("Enter username and password.");
      return;
    }
    setMsg("Logging in…");
    setTimeout(() => setMsg("Demo: login successful."), 900);
  };

  return (
    <div className="login-page">
      <div className="phone-side">
        <img
          src="https://static.cdninstagram.com/rsrc.php/v3/yD/r/Cg1vL6Q_LwL.png"
          alt="App preview"
          className="phone-image"
        />
      </div>

      <div className="form-side">
        <div className="login-box">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/9/95/Instagram_logo_2022.svg"
            alt="Instagram"
            className="insta-logo"
          />

          <form onSubmit={handleSubmit} className="login-form">
            <input
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Phone number, username, or email"
              className="input"
            />

            <div className="pwd-wrap">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="input"
              />
              <button
                type="button"
                className="show-btn"
                onClick={() => setShowPwd(!showPwd)}
              >
                {showPwd ? "Hide" : "Show"}
              </button>
            </div>

            <button type="submit" className="login-btn">
              Log in
            </button>

            <div className="divider">
              <div className="line" />
              <div className="or">OR</div>
              <div className="line" />
            </div>

            <button type="button" className="fb-btn">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMNEHYAYZ2SCOgcjzZ10vlGzoeDPkMPLwZJ4zkrbUA1oGqmAayt6mDLOkJQjDkfa5L68E&usqp=CAU"
                alt=""
                width="16"
                height="16"
              />
              Log in with Facebook
            </button>

            <a href="#!" className="forgot-link">
              Forgot password?
            </a>

            {msg && <p className="msg">{msg}</p>}
          </form>
        </div>

        <div className="signup-box">
          Don’t have an account? <a href="#!">Sign up</a>
        </div>

      </div>
    </div>
  );
}
