import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import AppointmentForm from "../components/appointments/AppointmentForm";
import AppointmentTable from "../components/appointments/AppointmentTable";
import api from "../services/api";
import { toast } from "react-toastify";

function Appointments() {

  const emptyAppointment = {
    id: "",
    appointmentDate: "",
    appointmentTime: "",
    status: "Pending",
    doctor: { id: "" },
    patient: { id: "" }
  };

  const [appointment, setAppointment] = useState(emptyAppointment);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    loadAppointments();
    loadDoctors();
    loadPatients();
  }, []);

  const loadAppointments = async () => {
    try {
      const res = await api.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load appointments");
    }
  };

  const loadDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadPatients = async () => {
    try {
      const res = await api.get("/patients");
      setPatients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveAppointment = async () => {

    try {

      const payload = {
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        status: appointment.status,
        doctor: {
          id: Number(appointment.doctor.id)
        },
        patient: {
          id: Number(appointment.patient.id)
        }
      };

      if (editing) {

        await api.put(
          `/appointments/${appointment.id}`,
          payload
        );

        toast.success("Appointment Updated");

      } else {

        await api.post("/appointments", payload);

  toast.success("Appointment Added");

await loadAppointments();

setAppointment(emptyAppointment);
setEditing(false);
      }

} catch (err) {

  console.error("Full Error:", err);

  if (err.response) {
    console.log("Status:", err.response.status);
    console.log("Response:", err.response.data);
  } else if (err.request) {
    console.log("No response from backend");
  } else {
    console.log(err.message);
  }

  toast.error("Operation Failed");

}

  };

  const editAppointment = (item) => {

    setAppointment({
      id: item.id,
      appointmentDate: item.appointmentDate,
      appointmentTime: item.appointmentTime,
      status: item.status,
      doctor: {
        id: item.doctor.id
      },
      patient: {
        id: item.patient.id
      }
    });

    setEditing(true);

  };

  const deleteAppointment = async (id) => {

    if (!window.confirm("Delete this appointment?"))
      return;

    try {

      await api.delete(`/appointments/${id}`);

      toast.success("Appointment Deleted");

      loadAppointments();

    } catch (err) {
  console.error(err);

  if (err.response) {
    console.log("Status:", err.response.status);
    console.log("Data:", err.response.data);
  }

  toast.error("Operation Failed");
}

  };

  return (

    <Layout>

      <h2 className="fw-bold mb-4">
        Appointments
      </h2>

      <AppointmentForm
        appointment={appointment}
        setAppointment={setAppointment}
        saveAppointment={saveAppointment}
        editing={editing}
        doctors={doctors}
        patients={patients}
      />

      <AppointmentTable
        appointments={appointments}
        editAppointment={editAppointment}
        deleteAppointment={deleteAppointment}
      />

    </Layout>

  );

}

export default Appointments;