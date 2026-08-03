import { useState } from "react";
import api from "../api/axiosConfig";
import NavigationBar from "../components/Navbar";
import { Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

function Assessment() {

    const [stressScore, setStressScore] = useState(0);
    const [anxietyScore, setAnxietyScore] = useState(0);
    const [happinessScore, setHappinessScore] = useState(0);

    const [assessmentResult, setAssessmentResult] = useState(null);


    const submitAssessment = async () => {

        try {

            const response = await api.post("/assessment/submit", {

                stressScore,
                anxietyScore,
                happinessScore

            });


            setAssessmentResult(response.data);


        } catch (error) {

            console.error(error);

            alert("Submission Failed");

        }

    };


    return (

        <>

            <NavigationBar />


            <div className="container mt-5">


                <Card className="shadow p-4">


                    <h2 className="mb-4">
                        🧠 Mental Health Assessment
                    </h2>



                    <Form>


                        <Form.Group className="mb-4">

                            <Form.Label>
                                1. How stressed do you feel today?
                            </Form.Label>


                            <Form.Select
                                onChange={(e)=>
                                    setStressScore(Number(e.target.value))
                                }
                            >

                                <option value="2">
                                    Never
                                </option>

                                <option value="5">
                                    Sometimes
                                </option>

                                <option value="8">
                                    Often
                                </option>

                                <option value="10">
                                    Always
                                </option>


                            </Form.Select>

                        </Form.Group>




                        <Form.Group className="mb-4">

                            <Form.Label>
                                2. How anxious have you been recently?
                            </Form.Label>


                            <Form.Select
                                onChange={(e)=>
                                    setAnxietyScore(Number(e.target.value))
                                }
                            >

                                <option value="2">
                                    Never
                                </option>

                                <option value="5">
                                    Sometimes
                                </option>

                                <option value="8">
                                    Often
                                </option>

                                <option value="10">
                                    Always
                                </option>


                            </Form.Select>

                        </Form.Group>




                        <Form.Group className="mb-4">

                            <Form.Label>
                                3. How happy do you feel today?
                            </Form.Label>


                            <Form.Select
                                onChange={(e)=>
                                    setHappinessScore(Number(e.target.value))
                                }
                            >

                                <option value="10">
                                    Very Happy
                                </option>

                                <option value="7">
                                    Happy
                                </option>

                                <option value="4">
                                    Neutral
                                </option>

                                <option value="1">
                                    Sad
                                </option>


                            </Form.Select>

                        </Form.Group>



                        <Button
                            variant="success"
                            onClick={submitAssessment}
                        >

                            Submit Assessment

                        </Button>


                    </Form>



                    {
                        assessmentResult && (

                            <Card className="mt-4 shadow border-success">


                                <Card.Body>


                                    <h3 className="text-success">
                                        ✅ Assessment Completed
                                    </h3>


                                    <hr />



                                    <h4>
                                        Total Score :
                                        <span className="text-primary">
                                            {" "}
                                            {assessmentResult.totalScore}
                                        </span>
                                    </h4>




                                    <h4>
                                        Status :
                                        <span className="text-danger">
                                            {" "}
                                            {assessmentResult.result}
                                        </span>
                                    </h4>



                                    <hr />



                                    <h4>
                                        🧠 Recommended Activities
                                    </h4>



                                   <div
                                style={{
                                    whiteSpace: "pre-line",
                                    background: "#f8f9fa",
                                    padding: "20px",
                                    borderRadius: "15px",
                                    lineHeight: "1.8"
                                }}
                            >
                                {assessmentResult.recommendation}
                            </div>



                                    <br />



                                    <Link to="/dashboard">

                                        <Button variant="primary">

                                            Go to Dashboard

                                        </Button>


                                    </Link>


                                </Card.Body>


                            </Card>

                        )
                    }



                </Card>


            </div>


        </>

    );

}


export default Assessment;