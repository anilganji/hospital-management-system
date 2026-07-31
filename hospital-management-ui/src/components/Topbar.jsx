import "./Topbar.css";
import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  return (
    <div
      className="d-flex justify-content-between align-items-center bg-white shadow-sm px-4"
      style={{ height: "70px" }}
    >
      <div>
        <h4 className="fw-bold mb-0">
          Hospital Management System
        </h4>
      </div>

      <div className="d-flex align-items-center">
        <span className="me-3 fw-semibold">
          Admin
        </span>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Topbar;