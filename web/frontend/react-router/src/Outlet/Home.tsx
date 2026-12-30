import { Outlet, NavLink } from "react-router";
import Aside from "./Aside";

// const linkClass = ({ isActive }: { isActive: boolean }) =>
//     isActive
//         ? "rounded-md bg-gray-200/10 px-3 py-1 text-white"
//         : "rounded-md px-3 py-1 hover:bg-gray-500/10";

export default function Home() {
    return (
        <>
          <div className="p-4">
              <nav className="flex gap-2 border-b border-gray-500/30 pb-3">
                  <NavLink to="/Outlet" end >Home</NavLink>
                  <NavLink to="/Outlet/about" >About</NavLink>
                  <NavLink to="/Outlet/contact" >Contact</NavLink>
              </nav>
  
              <main className="mt-4 flex gap-4">
                  <Aside />
                  <section className="flex-1 rounded-lg border border-gray-500/30 p-4">
                      <Outlet />
                  </section>
              </main>
          </div>
        </>
    );
}
