import { useState } from "react";

export default function Aside() {
    const [open, setOpen] = useState(false);

    return (
        <aside className="w-56 shrink-0 rounded-lg border border-gray-500/30 p-3">
            <button
                onClick={() => setOpen(!open)}
                className="flex w-full cursor-pointer justify-between rounded-md px-3 py-2 font-semibold hover:bg-gray-500/10"
            >
                <span>Aside</span>
                <span>{open ? "−" : "+"}</span>
            </button>

            <p className="mt-2 px-3 text-sm">
                {open ? "This is ./src/Outlet/Aside()" : 'Click "Aside" to load it'}
            </p>
        </aside>
    );
}