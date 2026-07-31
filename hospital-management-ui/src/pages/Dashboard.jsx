import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
    confirmed: 0,
    pending: 0,
    cancelled: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const doctors = await api.get("/doctors");
      const patients = await api.get("/patients");
      const appointments = await api.get("/appointments");

      const appointmentList = appointments.data;

      setStats({
        doctors: doctors.data.length,
        patients: patients.data.length,
        appointments: appointmentList.length,
        confirmed: appointmentList.filter(
          a => a.status === "Confirmed"
        ).length,
        pending: appointmentList.filter(
          a => a.status === "Pending"
        ).length,
        cancelled: appointmentList.filter(
          a => a.status === "Cancelled"
        ).length,
      });

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <h1 className="fw-bold mb-4">Dashboard</h1>

      <div className="row">

        <div className="col-md-4 mb-4">
          <DashboardCard
            title="Doctors"
            value={stats.doctors}
            icon="bi bi-person-badge"
            color="#2563eb"
          />
        </div>

        <div className="col-md-4 mb-4">
          <DashboardCard
            title="Patients"
            value={stats.patients}
            icon="bi bi-people"
            color="#10b981"
          />
        </div>

        <div className="col-md-4 mb-4">
          <DashboardCard
            title="Appointments"
            value={stats.appointments}
            icon="bi bi-calendar-check"
            color="#f59e0b"
          />
        </div>

        <div className="col-md-4 mb-4">
          <DashboardCard
            title="Confirmed"
            value={stats.confirmed}
            icon="bi bi-check-circle"
            color="#16a34a"
          />
        </div>

        <div className="col-md-4 mb-4">
          <DashboardCard
            title="Pending"
            value={stats.pending}
            icon="bi bi-clock"
            color="#eab308"
          />
        </div>

        <div className="col-md-4 mb-4">
          <DashboardCard
            title="Cancelled"
            value={stats.cancelled}
            icon="bi bi-x-circle"
            color="#dc2626"
          />
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;