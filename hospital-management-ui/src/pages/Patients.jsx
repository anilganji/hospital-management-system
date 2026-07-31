import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import PatientForm from "../components/patients/PatientForm";
import PatientTable from "../components/patients/PatientTable";
import api from "../services/api";
import { toast } from "react-toastify";

function Patients() {

  const emptyPatient = {
    id: "",
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: ""
  };

  const [patient, setPatient] = useState(emptyPatient);
  const [patients, setPatients] = useState([]);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await api.get("/patients");
      setPatients(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load patients");
    }
  };

  const savePatient = async () => {
    try {

      if (editing) {

        await api.put(`/patients/${patient.id}`, patient);

        toast.success("Patient Updated Successfully");

      } else {

        await api.post("/patients", patient);

        toast.success("Patient Added Successfully");

      }

      setPatient(emptyPatient);
      setEditing(false);
      loadPatients();

    } catch (err) {
      console.error(err);
      toast.error("Operation Failed");
    }
  };

  const editPatient = (item) => {

    setPatient(item);

    setEditing(true);

  };

  const deletePatient = async (id) => {

    if (!window.confirm("Delete this patient?"))
      return;

    try {

      await api.delete(`/patients/${id}`);

      toast.success("Patient Deleted");

      loadPatients();

    } catch (err) {

      console.error(err);

      toast.error("Delete Failed");

    }

  };

  return (
    <Layout>

      <h2 className="fw-bold mb-4">
        Patients
      </h2>

      <PatientForm
        patient={patient}
        setPatient={setPatient}
        savePatient={savePatient}
        editing={editing}
      />

      <PatientTable
        patients={patients}
        editPatient={editPatient}
        deletePatient={deletePatient}
      />

    </Layout>
  );
}

export default Patients;