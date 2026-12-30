
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Admin login credentials
    const adminEmail = "admin@marketpro.com";
    const adminPassword = "Admin@123";

    if (
      email.trim() === adminEmail &&
      password === adminPassword
    ) {
      setError("");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>MarketPro</h1>

        <p>Digital Marketing Management</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p style={{ color: "red", marginTop: "10px" }}>
              {error}
            </p>
          )}

          <button type="submit">
            Login
          </button>

        </form>

        <div className="demo-credentials">
          <p>Demo Login Details</p>
          <p>Email: admin@marketpro.com</p>
          <p>Password: Admin@123</p>
        </div>

      </div>

    </div>
  );
}

export default Login;

