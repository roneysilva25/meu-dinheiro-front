import { Route, Routes } from "react-router";
import { Home } from "../pages/Home";
import { Dashboard } from "../pages/Dashboard";

export function Router() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    )
} 