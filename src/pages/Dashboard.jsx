import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h1>🏠 Airbnb Dashboard</h1>
      <p>Welcome! You are logged in 🎉</p>

      <div style={styles.card}>
        <h3>Quick Actions</h3>
        <button style={styles.button}>View Listings</button>
        <button style={styles.button}>My Bookings</button>
        <button style={styles.button}>Profile</button>
      </div>

      <button onClick={handleLogout} style={styles.logout}>
        Logout
      </button>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
    background: "#f5f5f5",
  },
  card: {
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  button: {
    padding: "10px",
    cursor: "pointer",
  },
  logout: {
    padding: "10px 20px",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Dashboard;