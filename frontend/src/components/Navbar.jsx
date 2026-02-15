import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: "15px", background: "#333" }}>
      <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
      <Link to="/employees" style={linkStyle}>Employees</Link>
      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      }}>
        Logout
      </button>
    </div>
  );
}

const linkStyle = {
  color: "white",
  marginRight: "20px",
  textDecoration: "none",
};

export default Navbar;
