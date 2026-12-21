import { useState } from "react";
import "./Signup.css";
import { Link } from "react-router-dom";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="signup_page">
     <div className="signup_card">
    
       <h1>
          Foodie <span>Express</span>
        </h1>

        <h2>Create Account</h2>

        <p>Join us and order your favourite food!</p>

        <form>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name"  />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email"  />

          <label>Phone Number</label>
          <input type="tel" placeholder="Enter your phone number"  />

          <label>Password</label>

          <div className="password_box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              
            />

            
          </div>

          <button type="submit" className="signup_btn">
            Create Account
          </button>
        </form>

        <p className="signup_text">
           Already have an account? <Link to="/Login">Login</Link>
        </p>

      </div>
    </div>
  );
}
