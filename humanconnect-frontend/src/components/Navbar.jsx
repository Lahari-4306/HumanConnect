import { Navbar, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function NavigationBar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>

                <Navbar.Brand>
                    🧠 HumanConnect
                </Navbar.Brand>

                <Button
                    variant="outline-light"
                    onClick={logout}
                >
                    Logout
                </Button>

            </Container>
        </Navbar>
    );
}

export default NavigationBar;