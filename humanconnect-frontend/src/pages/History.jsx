import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import NavigationBar from "../components/Navbar";
import { Container, Table, Card } from "react-bootstrap";

function History() {

    const [history, setHistory] = useState([]);

    useEffect(() => {

        const fetchHistory = async () => {

            try {

                const response = await api.get("/assessment/history");

                console.log(response.data);

                setHistory(response.data); 

            } catch (error) {

                console.error(error);

                alert("Failed to load history");

            }

        };

        fetchHistory();

    }, []);

    return (

        <>
            <NavigationBar />

            <Container className="mt-5">

                <Card className="shadow">

                    <Card.Body>

                        <h2 className="mb-4">
                            Assessment History
                        </h2>

                        <Table striped bordered hover responsive>

                            <thead>

                                <tr>

                                    <th>Date</th>

                                    <th>Total Score</th>

                                    <th>Status</th>

                                </tr>

                            </thead>

                            <tbody>

                                {history.length === 0 ? (

                                    <tr>

                                        <td colSpan="3" className="text-center">

                                            No Assessments Found

                                        </td>

                                    </tr>

                                ) : (

                                    history.map((assessment, index) => (

                                        <tr key={index}>

                                            <td>
                                                {new Date(
                                                    assessment.createdAt
                                                ).toLocaleString()}
                                            </td>

                                            <td>
                                                {assessment.totalScore}
                                            </td>

                                            <td>
                                                {assessment.result}
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </Table>

                    </Card.Body>

                </Card>

            </Container>

        </>

    );
}

export default History;