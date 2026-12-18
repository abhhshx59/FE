
import { useState } from "react";
import "./Lp.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login_page">

      <div className="login_card">

        <h1>
          Foodie <span>Express</span>
        </h1>

        <h2>Welcome Back!</h2>

        <p className="login_subtitle">
          Login to continue ordering your favourite food.
        </p>

        <form>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>

          <div className="password_box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
            />

            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </span>

          </div>

          <div className="login_options">

            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#">Forgot Password?</a>

          </div>

          <button type="submit" className="login_btn">
            Login
          </button>

        </form>

        <p className="signup_text">
          Don't have an account? <a href="#">Sign Up</a>
        </p>

      </div>

    </div>
  );
}
