
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import "./App.css";
import Dashboard from "./pages/Dashboard";

export default function App() {
    return (
        <BrowserRouter>
            <div className="top">
                <h2>Budget Manager</h2>
                <nav className="top-nav">
                    <NavLink to="/" className="top-nav-link">
                        Podsumowanie
                    </NavLink>
                    <NavLink to="gowno" className="top-nav-link">
                        Gowno
                    </NavLink>
                </nav>
            </div>
            <Routes>
                <Route path="/" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}
