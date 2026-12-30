import { Route, Routes, NavLink } from "react-router";
import DeclarativeMode from "./ModesOfRouting/DeclarativeMode";
import Outlet from "./Outlet/Outlet";

function Menu() {
    return (
        <nav className="flex flex-col gap-2 p-4">
            <NavLink to="/DeclarativeMode">DeclarativeMode</NavLink>
            <NavLink to="/Outlet">Outlet</NavLink>
        </nav>
    );
}

export default function App() {
    return (
        <Routes>
            {/*<Route path="/" element={<Navigate to="/declarative-mode" replace />} />*/}
            <Route path="/" element={<Menu />} />
            <Route path="/DeclarativeMode" element={<DeclarativeMode />} />
            <Route path="/Outlet/*" element={<Outlet />} />
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
    );
}
