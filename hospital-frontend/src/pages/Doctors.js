import React, { useEffect, useState } from "react";
import axios from "axios";

function Doctors() {

    const [doctors, setDoctors] = useState([]);

    const [doctor, setDoctor] = useState({
        name: "",
        email: "",
        phone: "",
        specialization: ""
    });

    const [editingId, setEditingId] = useState(null);

    const [search, setSearch] = useState("");

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/doctors");
            setDoctors(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setDoctor({
            ...doctor,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editingId === null) {

                await axios.post(
                    "http://localhost:8080/api/doctors",
                    doctor
                );

            } else {

                await axios.put(
                    `http://localhost:8080/api/doctors/${editingId}`,
                    doctor
                );

            }

            setDoctor({
                name: "",
                email: "",
                phone: "",
                specialization: ""
            });

            setEditingId(null);

            loadDoctors();

        } catch (error) {
            console.log(error);
        }

    };

    const editDoctor = (doctor) => {

        setDoctor(doctor);

        setEditingId(doctor.id);

    };

    const deleteDoctor = async (id) => {

        if (!window.confirm("Delete this doctor?"))
            return;

        await axios.delete(
            `http://localhost:8080/api/doctors/${id}`
        );

        loadDoctors();

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                Doctor Management
            </h2>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search Doctor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <form onSubmit={handleSubmit}>

                <input
                    className="form-control mb-2"
                    name="name"
                    placeholder="Doctor Name"
                    value={doctor.name}
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-control mb-2"
                    name="email"
                    placeholder="Email"
                    value={doctor.email}
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-control mb-2"
                    name="phone"
                    placeholder="Phone"
                    value={doctor.phone}
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-control mb-3"
                    name="specialization"
                    placeholder="Specialization"
                    value={doctor.specialization}
                    onChange={handleChange}
                    required
                />

                <button className="btn btn-primary">
                    {editingId ? "Update Doctor" : "Add Doctor"}
                </button>

            </form>

            <hr />

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Specialization</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {doctors
                        .filter((d) =>
                            d.name.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((d) => (

                            <tr key={d.id}>

                                <td>{d.id}</td>

                                <td>{d.name}</td>

                                <td>{d.email}</td>

                                <td>{d.phone}</td>

                                <td>{d.specialization}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => editDoctor(d)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteDoctor(d.id)}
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

export default Doctors;