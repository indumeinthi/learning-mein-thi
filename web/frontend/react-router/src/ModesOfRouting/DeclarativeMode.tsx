import { Link, NavLink, Routes, Route } from "react-router";

const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
        ? "rounded-md bg-gray-200/10 px-3 py-1"
        : "rounded-md px-3 py-1 hover:bg-gray-500/10";

function DeclarativeModeHome() {
    return (
        <h1>
            {"DeclarativeModeHome -> "}
            <code>./src/ModesOfRouting/DeclarativeModeHome/Home()</code>
        </h1>
    );
}
function DeclarativeModeAbout() {
    return (
        <h1>
            {"DeclarativeModeAbout -> "}
            <code>./src/ModesOfRouting/DeclarativeModeAbout/About()</code>
        </h1>
    );
}

function Menu() {
    return (
        <nav className="flex flex-col gap-2 p-4">
            <Link to="Home" className="rounded-md px-3 py-1 hover:bg-gray-500/10">Home</Link>{" "}
            <NavLink to="About" className={linkClass}>
                About
            </NavLink>
        </nav>
    );
}

export default function DeclarativeMode() {
    return (
        <div>
            <h1>Declarative Routing</h1>
            <Routes>
                <Route path="/" element={<Menu />} />
                <Route path="/home" element={<DeclarativeModeHome />} />
                <Route path="/about" element={<DeclarativeModeAbout />} />
            </Routes>
        </div>
    );
}
