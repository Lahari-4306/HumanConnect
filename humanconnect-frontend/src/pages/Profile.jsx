import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import NavigationBar from "../components/Navbar";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
function Profile() {

    const navigate = useNavigate();
    const [profile, setProfile] = useState({

        
        fullName: "",
        email: "",
        age: "",
        gender: "",
        occupation: ""
    });

    const [message, setMessage] = useState("");

    useEffect(() => {

        fetchProfile();

    }, []);

    const fetchProfile = async () => {

        try {

            const response = await api.get("/profile");

            setProfile(response.data);

        } catch (error) {

            alert("Failed to load profile");

        }

    };

    const updateProfile = async () => {

        try {

            const response = await api.put("/profile", {

                fullName: profile.fullName,
                age: profile.age,
                gender: profile.gender,
                occupation: profile.occupation

            });

            setProfile(response.data);

            setMessage("Profile Updated Successfully");

        } catch (error) {

            alert("Update Failed");

        }

    };

    return (

        <>
            <NavigationBar />

            <Container className="mt-5">

                <Card className="shadow p-4">

                    <h2 className="mb-4">
                        👤 My Profile
                    </h2>

                    {message &&

                        <Alert variant="success">

                            {message}

                        </Alert>

                    }

                    <Form>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Full Name
                            </Form.Label>

                            <Form.Control
                                value={profile.fullName}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        fullName: e.target.value
                                    })
                                }
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Email
                            </Form.Label>

                            <Form.Control
                                value={profile.email}
                                disabled
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Age
                            </Form.Label>

                            <Form.Control
                                type="number"
                                value={profile.age}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        age: e.target.value
                                    })
                                }
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Gender
                            </Form.Label>

                            <Form.Select
                                value={profile.gender}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        gender: e.target.value
                                    })
                                }
                            >

                                <option>Male</option>

                                <option>Female</option>

                                <option>Other</option>

                            </Form.Select>

                        </Form.Group>

                        <Form.Group className="mb-4">

                            <Form.Label>
                                Occupation
                            </Form.Label>

                            <Form.Control
                                value={profile.occupation}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        occupation: e.target.value
                                    })
                                }
                            />

                        </Form.Group>

                       <div className="d-flex gap-3">

                        <Button
                            variant="primary"
                            onClick={updateProfile}
                        >
                            Save Changes
                        </Button>

                        {message && (
                            <Button
                                variant="success"
                                onClick={() => navigate("/dashboard")}
                            >
                                Back to Dashboard
                            </Button>
                        )}

                    </div>

                    </Form>

                </Card>

            </Container>

        </>

    );

}

export default Profile;