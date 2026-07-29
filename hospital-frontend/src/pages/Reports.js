import React, { useEffect, useState } from "react";
import axios from "axios";

function Reports() {

    const [report, setReport] = useState({});

    useEffect(() => {
        loadReport();
    }, []);

    const loadReport = async () => {

        const res = await axios.get(
            "http://localhost:8080/api/reports"
        );

        setReport(res.data);

    };

    return (

        <div className="container mt-4">

            <h2>Hospital Reports</h2>

            <table className="table table-bordered mt-4">

                <tbody>

                    <tr>
                        <th>Total Doctors</th>
                        <td>{report.Doctors}</td>
                    </tr>

                    <tr>
                        <th>Total Patients</th>
                        <td>{report.Patients}</td>
                    </tr>

                    <tr>
                        <th>Total Appointments</th>
                        <td>{report.Appointments}</td>
                    </tr>

                    <tr>
                        <th>Confirmed</th>
                        <td>{report.Confirmed}</td>
                    </tr>

                    <tr>
                        <th>Pending</th>
                        <td>{report.Pending}</td>
                    </tr>

                    <tr>
                        <th>Cancelled</th>
                        <td>{report.Cancelled}</td>
                    </tr>

                </tbody>

            </table>

        </div>

    );

}

export default Reports;