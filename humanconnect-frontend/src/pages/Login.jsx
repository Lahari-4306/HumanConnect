import { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate,Link} from "react-router-dom";
import { Card, Form, Button } from "react-bootstrap";
import "../styles/login.css";


function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const response = await api.post("/auth/login", {

                email,
                password

            });

            localStorage.setItem("token", response.data.token);

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            alert("Invalid Credentials");
        }

    };

    return (

        <div className="login-container">

            <Card className="login-card">

                <div className="logo">
                    🧠
                </div>

                <h2 className="login-title">
                    HumanConnect
                </h2>

                <Form>

                    <Form.Group className="mb-3">

                        <Form.Label>Email</Form.Label>

                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                    </Form.Group>

                    <Form.Group className="mb-3">

                        <Form.Label>Password</Form.Label>

                        <Form.Control
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                    </Form.Group>

                    <Button
                        className="login-btn"
                        onClick={login}
                    >
                        Login
                    </Button>
                    <div className="text-center mt-3">
    New to HumanConnect?{" "}
    <Link to="/register">
        Register
    </Link>
</div>

                </Form>

            </Card>

        </div>

    );
}

export default Login;