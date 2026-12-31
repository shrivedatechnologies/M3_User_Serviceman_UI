
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function UserLayout() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#f4f6fc]">

            {/* Sidebar */}
            <Sidebar
                isOpen={isOpen}
                setIsOpen={setIsOpen}
            />

            {/* Main application */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Navbar */}
                <Navbar setIsOpen={setIsOpen} />

                {/* Page content */}
                <main
                    id="main-content"
                    className="mx-auto w-full max-w-[1600px] flex-1 p-3 sm:p-5 lg:p-8"
                >
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default UserLayout;
