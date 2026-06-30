import React from "react";
import "./Login.css";
import logoDark from "../../assets/logo-dark.png";
import bgImage from "../../assets/header-5.jpg";

const Login = () => {
  return (
    <>
      <div
        className="form-container"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="overlay">
          <div className="form-container2">
            <img src={logoDark} alt="" className="service-logo" />
            <div className="form-content">
              <h2>LOGIN WITH ELIXIR</h2>
              <form>
                <input placeholder=" Email or username"></input>
                <input placeholder="Password"></input>
                <div className="login-btn">
                  <div className="checkboxx">
                    <input id="remember" type="checkbox" />
                    <label for="remember">Remember me</label>
                  </div>
                  <button>Login</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
