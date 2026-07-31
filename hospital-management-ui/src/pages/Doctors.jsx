import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import DoctorForm from "../components/doctors/DoctorForm";
import DoctorTable from "../components/doctors/DoctorTable";

function Doctors() {

  const emptyDoctor = {
    id: "",
    name: "",
    specialization: "",
    phone: "",
    email: ""
  };

  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState(emptyDoctor);
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    const res = await api.get("/doctors");
    setDoctors(res.data);
  };

  const saveDoctor = async () => {
    if (editing) {
      await api.put(`/doctors/${doctor.id}`, doctor);
    } else {
      await api.post("/doctors", doctor);
    }

    setDoctor(emptyDoctor);
    setEditing(false);
    loadDoctors();
  };

  const editDoctor = (doc) => {
    setDoctor(doc);
    setEditing(true);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteDoctor = async (id) => {

    if (!window.confirm("Delete this doctor?"))
      return;

    await api.delete(`/doctors/${id}`);

    loadDoctors();
  };

  const filteredDoctors = useMemo(() => {
    return doctors.filter((d) =>
      d.name?.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization?.toLowerCase().includes(search.toLowerCase())
    );
  }, [doctors, search]);

  return (
    <Layout>

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold">
            Doctors Management
          </h2>

          <p className="text-muted">
            Manage all doctors from one place.
          </p>

        </div>

        <div className="badge bg-primary fs-6 p-3">
          Total Doctors : {doctors.length}
        </div>

      </div>

      <div className="card shadow-sm p-4 mb-4">

        <input
          className="form-control"
          placeholder="🔍 Search Doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <DoctorForm
        doctor={doctor}
        setDoctor={setDoctor}
        saveDoctor={saveDoctor}
        editing={editing}
      />

      <DoctorTable
        doctors={filteredDoctors}
        editDoctor={editDoctor}
        deleteDoctor={deleteDoctor}
      />

    </Layout>
  );
}

export default Doctors;