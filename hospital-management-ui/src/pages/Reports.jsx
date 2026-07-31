import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Reports() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const doctorsRes = await api.get("/doctors");
      const patientsRes = await api.get("/patients");
      const appointmentsRes = await api.get("/appointments");

      setDoctors(doctorsRes.data);
      setPatients(patientsRes.data);
      setAppointments(appointmentsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const confirmed = appointments.filter(
    (a) => a.status === "Confirmed"
  ).length;

  const pending = appointments.filter(
    (a) => a.status === "Pending"
  ).length;

  const cancelled = appointments.filter(
    (a) => a.status === "Cancelled"
  ).length;

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Hospital Management Report", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [["Category", "Count"]],
      body: [
        ["Doctors", doctors.length],
        ["Patients", patients.length],
        ["Appointments", appointments.length],
        ["Confirmed", confirmed],
        ["Pending", pending],
        ["Cancelled", cancelled],
      ],
    });

    doc.save("Hospital_Report.pdf");
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold mb-0">Reports</h2>

        <div>
          <button
            className="btn btn-danger me-2"
            onClick={exportPDF}
          >
            <i className="bi bi-file-earmark-pdf me-2"></i>
            Export PDF
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            <i className="bi bi-printer me-2"></i>
            Print
          </button>
        </div>

      </div>

      <div className="row">

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Total Doctors</h5>
            <h2 className="text-primary">{doctors.length}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Total Patients</h5>
            <h2 className="text-success">{patients.length}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Total Appointments</h5>
            <h2 className="text-warning">{appointments.length}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Confirmed</h5>
            <h2 className="text-success">{confirmed}</h2>
          </div>
        </div>

      </div>

      <div className="row">

        <div className="col-md-6 mb-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Pending Appointments</h5>
            <h2 className="text-warning">{pending}</h2>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Cancelled Appointments</h5>
            <h2 className="text-danger">{cancelled}</h2>
          </div>
        </div>

      </div>
    </Layout>
  );
}

export default Reports;