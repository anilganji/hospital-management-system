import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("loggedIn", "true");
      navigate("/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg,#2563EB,#1E40AF)"
      }}
    >
      <div
        className="card shadow p-4"
        style={{
          width: "400px",
          borderRadius: "20px"
        }}
      >
        <div className="text-center mb-4">
          <i
            className="bi bi-hospital"
            style={{ fontSize: "60px", color: "#2563EB" }}
          ></i>

          <h2 className="mt-3">Hospital Management</h2>

          <p className="text-muted">
            Login to continue
          </p>
          <p className="text-center mt-3">
  Don't have an account?{" "}
  <Link to="/register">Register</Link>
</p>
        </div>

        <form onSubmit={login}>

          <div className="mb-3">

            <label className="form-label">
              Username
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

          </div>

          <div className="mb-4">

            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <div className="text-center mt-3">
          <small className="text-muted">
            Demo Login: <b>admin / admin123</b>
          </small>
        </div>

      </div>
    </div>
  );
}

export default Login;