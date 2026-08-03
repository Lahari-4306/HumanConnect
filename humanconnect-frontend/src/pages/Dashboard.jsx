import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { Link } from "react-router-dom";
import NavigationBar from "../components/Navbar";
import { Card, Row, Col, Button, Container } from "react-bootstrap";
import ScoreChart from "../components/ScoreChart";

import {
    FaHeartbeat,
    FaChartLine,
    FaClipboardList,
    FaHistory,
    FaUser
} from "react-icons/fa";

import "../styles/dashboard.css";

function Dashboard() {

    const [data, setData] = useState(null);
    const [trendData, setTrendData] = useState([]);

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                // Dashboard Data
                const response = await api.get("/dashboard");
                setData(response.data);

                // Score Trend Data
                const trendResponse = await api.get("/dashboard/trend");

                const formattedData = trendResponse.data.map((item, index) => ({

                    date: `Assessment ${index + 1}`,

                    totalScore: item.totalScore

                }));

                setTrendData(formattedData);

            } catch (error) {

                console.error(error);

                alert("Failed to load dashboard");

            }

        };

        fetchDashboard();

    }, []);

    if (!data) {
        return (
            <>
                <NavigationBar />
                <h3 className="text-center mt-5">
                    Loading...
                </h3>
            </>
        );
    }

    return (

        <>
            <NavigationBar />

            <div className="dashboard-container">

                <Container className="pt-4">

                    {/* Welcome Card */}

                    <div className="welcome-card">

                        <h2>
                            Welcome back, {data.name} 👋
                        </h2>

                        <p className="text-muted">
                            Here's a quick overview of your mental health progress.
                        </p>

                    </div>

                    {/* Statistics */}

                    <Row>

                        <Col lg={4} md={6} className="mb-4">

                            <Card className="stat-card shadow">

                                <Card.Body className="text-center">

                                    <FaChartLine
                                        size={40}
                                        color="#0d6efd"
                                    />

                                    <h5 className="mt-3">
                                        Latest Score
                                    </h5>

                                    <div className="stat-number">
                                        {data.latestScore}
                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col lg={4} md={6} className="mb-4">

                            <Card className="stat-card shadow">

                                <Card.Body className="text-center">

                                    <FaHeartbeat
                                        size={40}
                                        color="red"
                                    />

                                    <h5 className="mt-3">
                                        Mental Status
                                    </h5>

                                    <div className="stat-number">
                                        {data.status}
                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col lg={4} md={6} className="mb-4">

                            <Card className="stat-card shadow">

                                <Card.Body className="text-center">

                                    <FaClipboardList
                                        size={40}
                                        color="green"
                                    />

                                    <h5 className="mt-3">
                                        Assessments
                                    </h5>

                                    <div className="stat-number">
                                        {data.totalAssessments}
                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    {/* Quick Actions */}

                    <div className="quick-actions">

                        <h3 className="mb-4">
                            Quick Actions
                        </h3>

                        <Link to="/assessment">

                            <Button
                                className="action-btn me-3"
                            >
                                Take Assessment
                            </Button>

                        </Link>

                        <Link to="/history">

                            <Button
                                variant="success"
                                className="action-btn me-3"
                            >
                                <FaHistory /> View History
                            </Button>

                        </Link>

                        <Link to="/profile">

                        <Button
                            variant="secondary"
                            className="action-btn"
                        >
                            <FaUser /> Profile
                        </Button>

                    </Link>

                    </div>

                    {/* Score Trend Chart */}

                    <Row className="mt-5">

                        <Col>

                            <Card className="shadow">

                                <Card.Body>

                                    <h3 className="mb-4">
                                        📈 Score Trend
                                    </h3>

                                    <ScoreChart data={trendData} />

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                </Container>

            </div>

        </>

    );
}

export default Dashboard;