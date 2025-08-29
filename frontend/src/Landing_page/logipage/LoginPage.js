import React, { useState } from "react";
import { TrendingUp, Shield, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import "./LoginPage.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);
    setErrors({});

    try {
      console.log("Attempting to login..."); // Debug log
      
      const res = await fetch("http://localhost:3002/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      console.log("Response status:", res.status); // Debug log
      console.log("Response ok:", res.ok); // Debug log

      const data = await res.json();
      console.log("Response data:", data); // Debug log

      if (res.ok) {
        // Save token and user data to localStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        console.log("Login successful, redirecting to dashboard..."); // Debug log
        
        // Redirect to dashboard app (separate React app on port 3001)
        window.location.href = "http://localhost:3001/dashboard/home";
      } else {
        setErrors({ submit: data.error || "Login failed" });
      }
    } catch (err) {
      console.error("Login error:", err);
      
      // More specific error messages
      let errorMessage = "Login failed: ";
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        errorMessage += "Cannot connect to server. Please check if the backend is running.";
      } else {
        errorMessage += err.message;
      }
      
      setErrors({ submit: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">
          <TrendingUp size={20} className="icon" />
          Welcome Back
        </h2>

        <p className="login-subtitle">Sign in to your trading account</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              onChange={handleInputChange}
              value={formData.email}
              className="form-input"
              disabled={isLoading}
              placeholder="Enter your email"
            />
            {errors.email && <small className="error-text">{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>Password:</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                onChange={handleInputChange}
                value={formData.password}
                className="form-input password-input"
                disabled={isLoading}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <small className="error-text">{errors.password}</small>}
          </div>

          {errors.submit && <div className="error-text submit-error">{errors.submit}</div>}
          
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/signup" className="signup-link">
              Sign up here
            </Link>
          </p>
          
          <p className="secure-text">
            <Shield size={18} className="icon" />
            Your data is secure
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;