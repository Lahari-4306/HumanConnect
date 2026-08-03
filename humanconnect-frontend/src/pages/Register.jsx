import { useState } from "react";
import { Card, Form, Button, Container } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosConfig";
import "../styles/login.css";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        age: "",
        gender: "",
        occupation: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const register = async () => {

        try {

            const response = await api.post("/auth/register", {
                ...formData,
                age: Number(formData.age)
            });

            alert(response.data.message);

            navigate("/");

        } catch (error) {

            alert("Registration Failed");
        }
    };

    return (

        <Container className="login-container">

            <Card className="login-card">

                <div className="logo">🧠</div>

                <h2 className="login-title">
                    HumanConnect
                </h2>

                <Form>

                    <Form.Group className="mb-3">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Age</Form.Label>
                        <Form.Control
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Gender</Form.Label>
                        <Form.Select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="">Select</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Occupation</Form.Label>
                        <Form.Control
                            name="occupation"
                            value={formData.occupation}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Button
                        className="login-btn"
                        onClick={register}
                    >
                        Register
                    </Button>

                    <div className="text-center mt-3">
                        Already have an account?{" "}
                        <Link to="/">Login</Link>
                    </div>

                </Form>

            </Card>

        </Container>
    );
}

export default Register;