import React, { useState } from "react";
import { TrendingUp, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation
import "./Signup.css";

function Signup() {
  const navigate = useNavigate(); // ✅ Hook for navigation

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (validate()) {
  //     try {
  //       const res = await fetch("http://localhost:3002/signup", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(formData),
  //       });

  //       const data = await res.json();
  //       if (res.ok) {
  //         // Save token if you want to keep the session
  //         localStorage.setItem("token", data.token);

  //         // Redirect to dashboard
  //         navigate("/dashboard/home");
  //       } else {
  //         alert(data.error || "Signup failed");
  //       }
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   }
  // };
  
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (validate()) {
//     try {
//       const res = await fetch("http://localhost:3002/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         // ✅ Save token for future API requests (optional)
//         localStorage.setItem("token", data.token);

//         // ✅ Redirect to Dashboard app (3001)
//         window.location.href = "http://localhost:3001/dashboard/home";
//       } else {
//         alert(data.error || "Signup failed");
//       }
//     } catch (err) {
//       console.error("Signup error:", err);
//     }
//   }
// };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validate()) return;

  try {
    const res = await fetch("http://localhost:3002/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      window.location.href = "http://localhost:3001/dashboard/home";
    } else {
      alert(data.error || "Signup failed");
    }
  } catch (err) {
    console.error("Signup error:", err);
    alert(`Signup failed: ${err.message}`);
  }
};


  return (
    <div className="signup-container">
      <h2 className="signup-title">
        <TrendingUp size={20} className="icon" />
        Stock Trading Signup
      </h2>

      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            onChange={handleInputChange}
            value={formData.username}
            className="form-input"
          />
          {errors.username && <small className="error-text">{errors.username}</small>}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            onChange={handleInputChange}
            value={formData.email}
            className="form-input"
          />
          {errors.email && <small className="error-text">{errors.email}</small>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            onChange={handleInputChange}
            value={formData.password}
            className="form-input"
          />
          {errors.password && <small className="error-text">{errors.password}</small>}
        </div>

        <button type="submit" className="signup-btn">Sign Up</button>
      </form>

      <p className="secure-text">
        <Shield size={18} className="icon" />
        Your data is secure
      </p>
    </div>
  );
}

export default Signup;
