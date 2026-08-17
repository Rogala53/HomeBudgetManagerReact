
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import ExpensesPage from "./pages/Expenses";
import type { IApiService } from "./services/apiService/IApiService";
import { ApiService } from "./services/apiService/apiService";
import IncomesPage from "./pages/Incomes";
export interface PageProps {
    apiService: IApiService
}

export default function App() {
    const url = '127.0.0.1';
    const port = 5050;
    const apiService = new ApiService(url, port)
    return (
        <BrowserRouter>
            <div className="top">
                <h2>Budget Manager</h2>
                <nav className="top-nav">
                    <NavLink to="/" className="top-nav-link">
                        Podsumowanie
                    </NavLink>
                    <NavLink to="expenses" className="top-nav-link">
                        Wydatki
                    </NavLink>
                    <NavLink to="incomes" className="top-nav-link">
                        Przychody
                    </NavLink>
                </nav>
            </div>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/expenses" element={<ExpensesPage apiService={apiService} />} />
                <Route path="/incomes" element={<IncomesPage apiService={apiService} /> } />
            </Routes>
        </BrowserRouter>
    );
}
