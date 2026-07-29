import { useState } from "react";
import axios from "axios";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const res = await axios.post(
                "http://localhost:8080/api/login",
                {
                    username,
                    password
                }
            );

            if (res.data.success) {

                localStorage.setItem("loggedIn", "true");

                alert("Login Successful!");

                window.location.href = "/dashboard";

            } else {

                alert(res.data.message);

            }

        } catch (err) {

            alert("Server Error");

        }
    };

    return (

        <div className="container mt-5">

            <div className="card p-4 mx-auto" style={{ width: "400px" }}>

                <h2 className="text-center mb-4">
                    Hospital Login
                </h2>

                <input
                    className="form-control mb-3"
                    placeholder="Username"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="btn btn-primary"
                    onClick={login}
                >
                    Login
                </button>

            </div>

        </div>

    );
}

export default Login;