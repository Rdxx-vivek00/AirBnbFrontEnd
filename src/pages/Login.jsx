import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // 🔥 for redirect

  const handleLogin = async () => {
    console.log("Login data:", { email, password });

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const token = res.data.accessToken;

      // ✅ Store token
      localStorage.setItem("token", token);

      console.log("Login success:", token);

      // 🔥 Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
      alert("Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleLogin} style={styles.button}>
        Login
      </button>

      <p>
        Don’t have an account? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
};

// ✅ Simple styling
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },
  input: {
    padding: "10px",
    width: "250px",
  },
  button: {
    padding: "10px",
    width: "270px",
    cursor: "pointer",
  },
};

export default Login;