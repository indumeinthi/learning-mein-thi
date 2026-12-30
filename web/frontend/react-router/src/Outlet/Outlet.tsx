// <Outlet /> is a placeholder that renders the matched child route of the currently matched parent route.
// <Outlet> acts as a placeholder for rendering child components within a parent component when using React Router. 
// Specifically, when the parent route matches, the corresponding child route is rendered in its place.
// 
// By placing <Outlet> within a parent component, child components are rendered at that location.

import { Route, Routes } from "react-router";
import Home from "./Home";
import Hero from "./Hero";
import About from "./About";
import Contact from "./Contact";

export default function Outlet() {
    return (
        <Routes>
            <Route path="/" element={<Home />}>
                <Route index element={<Hero />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
            </Route>
        </Routes>
    );
}