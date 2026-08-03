import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Assessment from "./pages/Assessment";
import History from "./pages/History";
import Profile from "./pages/Profile";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/assessment" element={<Assessment />} />

                <Route path="/history" element={<History />} />

                <Route path="/profile" element={<Profile />} />

            </Routes>

        </BrowserRouter>

    );
}

export default App;