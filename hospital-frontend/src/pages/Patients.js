import React, { useEffect, useState } from "react";
import axios from "axios";

function Patients() {

    const [patients, setPatients] = useState([]);

    const [patient, setPatient] = useState({
        name: "",
        age: "",
        gender: "",
        disease: "",
        phone: ""
    });

    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/patients");
            setPatients(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editingId == null) {

                await axios.post(
                    "http://localhost:8080/api/patients",
                    patient
                );

            } else {

                await axios.put(
                    `http://localhost:8080/api/patients/${editingId}`,
                    patient
                );

            }

            setPatient({
                name: "",
                age: "",
                gender: "",
                disease: "",
                phone: ""
            });

            setEditingId(null);

            loadPatients();

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }

    };

    const editPatient = (patient) => {

        setPatient(patient);
        setEditingId(patient.id);

    };

    const deletePatient = async (id) => {

        if (!window.confirm("Delete this patient?"))
            return;

        await axios.delete(
            `http://localhost:8080/api/patients/${id}`
        );

        loadPatients();

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                Patient Management
            </h2>

            <input
                className="form-control mb-3"
                placeholder="Search Patient..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <form onSubmit={handleSubmit}>

                <div className="row">

                    <div className="col-md-4">

                        <input
                            className="form-control mb-3"
                            name="name"
                            placeholder="Patient Name"
                            value={patient.name}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="col-md-2">

                        <input
                            type="number"
                            className="form-control mb-3"
                            name="age"
                            placeholder="Age"
                            value={patient.age}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="col-md-2">

                        <select
                            className="form-control mb-3"
                            name="gender"
                            value={patient.gender}
                            onChange={handleChange}
                            required
                        >

                            <option value="">Gender</option>
                            <option>Male</option>
                            <option>Female</option>

                        </select>

                    </div>

                    <div className="col-md-4">

                        <input
                            className="form-control mb-3"
                            name="phone"
                            placeholder="Phone Number"
                            value={patient.phone}
                            onChange={handleChange}
                            required
                        />

                    </div>

                </div>

                <input
                    className="form-control mb-3"
                    name="disease"
                    placeholder="Disease"
                    value={patient.disease}
                    onChange={handleChange}
                    required
                />

                <button className="btn btn-success">

                    {editingId ? "Update Patient" : "Add Patient"}

                </button>

            </form>

            <hr />

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Disease</th>
                        <th>Phone</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {patients

                        .filter((p) =>
                            p.name.toLowerCase().includes(search.toLowerCase())
                        )

                        .map((p) => (

                            <tr key={p.id}>

                                <td>{p.id}</td>
                                <td>{p.name}</td>
                                <td>{p.age}</td>
                                <td>{p.gender}</td>
                                <td>{p.disease}</td>
                                <td>{p.phone}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => editPatient(p)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deletePatient(p.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                </tbody>

            </table>

        </div>

    );

}

export default Patients;