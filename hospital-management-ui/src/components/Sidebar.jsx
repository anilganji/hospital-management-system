import { NavLink } from "react-router-dom";


function Sidebar() {
  const menus = [
    {
      name: "Dashboard",
      icon: "bi bi-speedometer2",
      path: "/dashboard",
    },
    {
      name: "Doctors",
      icon: "bi bi-person-badge",
      path: "/doctors",
    },
    {
      name: "Patients",
      icon: "bi bi-people",
      path: "/patients",
    },
    {
      name: "Appointments",
      icon: "bi bi-calendar-check",
      path: "/appointments",
    },
    {
      name: "Reports",
      icon: "bi bi-bar-chart",
      path: "/reports",
    },
  ];

  return (
    <div
      className="bg-dark text-white position-fixed"
      style={{
        width: "260px",
        height: "100vh",
      }}
    >
      <div className="text-center py-4">

        <i
          className="bi bi-hospital"
          style={{
            fontSize: "55px",
            color: "#0d6efd",
          }}
        ></i>

        <h3 className="mt-2">Hospital</h3>

      </div>

      <ul className="nav flex-column px-3">

        {menus.map((menu) => (

          <li className="nav-item mb-2" key={menu.path}>

            <NavLink
              to={menu.path}
              className={({ isActive }) =>
                `nav-link rounded p-3 ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-light"
                }`
              }
            >
              <i className={`${menu.icon} me-3`}></i>
              {menu.name}
            </NavLink>

          </li>

        ))}

      </ul>
    </div>
  );
}

export default Sidebar;