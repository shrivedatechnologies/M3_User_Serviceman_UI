
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function UserLayout() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#f4f6fc] lg:flex">
            <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

            <div className="min-w-0 flex-1">
                <Navbar setIsOpen={setIsOpen} />

                <main className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default UserLayout;
