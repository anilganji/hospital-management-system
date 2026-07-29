import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {

    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [appointment, setAppointment] = useState({
        appointmentDate: "",
        appointmentTime: "",
        status: "Pending",
        doctor: {
            id: ""
        },
        patient: {
            id: ""
        }
    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadAppointments();
        loadDoctors();
        loadPatients();
    }, []);

    const loadAppointments = async () => {
        const res = await axios.get("http://localhost:8080/api/appointments");
        setAppointments(res.data);
    };

    const loadDoctors = async () => {
        const res = await axios.get("http://localhost:8080/api/doctors");
        setDoctors(res.data);
    };

    const loadPatients = async () => {
        const res = await axios.get("http://localhost:8080/api/patients");
        setPatients(res.data);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (editingId == null) {

            await axios.post(
                "http://localhost:8080/api/appointments",
                appointment
            );

        } else {

            await axios.put(
                `http://localhost:8080/api/appointments/${editingId}`,
                appointment
            );

        }

        resetForm();
        loadAppointments();
    };

    const resetForm = () => {

        setAppointment({
            appointmentDate: "",
            appointmentTime: "",
            status: "Pending",
            doctor: {
                id: ""
            },
            patient: {
                id: ""
            }
        });

        setEditingId(null);

    };

    const editAppointment = (a) => {

        setEditingId(a.id);

        setAppointment({
            appointmentDate: a.appointmentDate,
            appointmentTime: a.appointmentTime,
            status: a.status,
            doctor: {
                id: a.doctor?.id
            },
            patient: {
                id: a.patient?.id
            }
        });

    };

    const deleteAppointment = async (id) => {

        if (!window.confirm("Delete Appointment?"))
            return;

        await axios.delete(
            `http://localhost:8080/api/appointments/${id}`
        );

        loadAppointments();

    };

    return (

        <div className="container mt-4">

            <h2>Appointment Management</h2>

            <form onSubmit={handleSubmit}>

                <div className="row">

                    <div className="col-md-3">

                        <input
                            type="date"
                            className="form-control"
                            value={appointment.appointmentDate}
                            onChange={(e) =>
                                setAppointment({
                                    ...appointment,
                                    appointmentDate: e.target.value
                                })
                            }
                            required
                        />

                    </div>

                    <div className="col-md-2">

                        <input
                            type="time"
                            className="form-control"
                            value={appointment.appointmentTime}
                            onChange={(e) =>
                                setAppointment({
                                    ...appointment,
                                    appointmentTime: e.target.value
                                })
                            }
                            required
                        />

                    </div>

                    <div className="col-md-3">

                        <select
                            className="form-control"
                            value={appointment.doctor.id}
                            onChange={(e) =>
                                setAppointment({
                                    ...appointment,
                                    doctor: {
                                        id: e.target.value
                                    }
                                })
                            }
                            required
                        >

                            <option value="">
                                Select Doctor
                            </option>

                            {doctors.map((d) => (

                                <option
                                    key={d.id}
                                    value={d.id}
                                >
                                    {d.name}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="col-md-3">

                        <select
                            className="form-control"
                            value={appointment.patient.id}
                            onChange={(e) =>
                                setAppointment({
                                    ...appointment,
                                    patient: {
                                        id: e.target.value
                                    }
                                })
                            }
                            required
                        >

                            <option value="">
                                Select Patient
                            </option>

                            {patients.map((p) => (

                                <option
                                    key={p.id}
                                    value={p.id}
                                >
                                    {p.name}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="col-md-1">

                        <select
                            className="form-control"
                            value={appointment.status}
                            onChange={(e) =>
                                setAppointment({
                                    ...appointment,
                                    status: e.target.value
                                })
                            }
                        >

                            <option>Pending</option>
                            <option>Confirmed</option>
                            <option>Cancelled</option>

                        </select>

                    </div>

                </div>

                <button
                    className="btn btn-primary mt-3"
                >
                    {editingId ? "Update" : "Book Appointment"}
                </button>

            </form>

            <hr />

            <table className="table table-bordered table-hover">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Doctor</th>
                        <th>Patient</th>
                        <th>Status</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {appointments.map((a) => (

                        <tr key={a.id}>

                            <td>{a.id}</td>
                            <td>{a.appointmentDate}</td>
                            <td>{a.appointmentTime}</td>
                            <td>{a.doctor?.name}</td>
                            <td>{a.patient?.name}</td>
                            <td>{a.status}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => editAppointment(a)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteAppointment(a.id)}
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

export default Appointments;