import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <Navbar />

                <div className="container mt-4">

                    <h2>Dashboard</h2>

                    <div className="row">

                        <div className="col-md-4">

                            <div className="card p-4">

                                <h3>Doctors</h3>

                                <h1>1</h1>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card p-4">

                                <h3>Patients</h3>

                                <h1>1</h1>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card p-4">

                                <h3>Appointments</h3>

                                <h1>1</h1>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;