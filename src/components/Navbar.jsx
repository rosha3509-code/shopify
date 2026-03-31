import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ color: "#fff" }}>Home</Link>
      <Link to="/cart" style={{ color: "#fff" }}>Cart</Link>
    </nav>
  );
}