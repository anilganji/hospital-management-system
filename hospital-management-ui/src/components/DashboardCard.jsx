import "./DashboardCard.css";

function DashboardCard({ title, value, icon, color }) {
  return (
    <div className="dashboard-card">
      <div className="card-icon" style={{ backgroundColor: color }}>
        <i className={icon}></i>
      </div>

      <div className="card-content">
        <h5>{title}</h5>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default DashboardCard;