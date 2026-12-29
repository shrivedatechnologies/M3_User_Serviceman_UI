
import { useSelector } from "react-redux";
import { Menu, Bell, ChevronDown, UserCircle } from "lucide-react";

function Navbar({ setIsOpen }) {
    const user = useSelector((state) => state.auth.user);

    return (
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-5 sm:px-8 sticky top-0 z-30">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsOpen(true)}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
                    aria-label="Open navigation"
                >
                    <Menu size={23} />
                </button>

                <div>
                    <p className="text-sm text-gray-400">Citizen Portal</p>
                    <h2 className="text-lg font-bold text-[#0b1437]">
                        Welcome back!
                    </h2>
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
                <button
                    className="relative p-2 text-gray-500 hover:text-blue-600"
                    aria-label="Notifications"
                    title="Notifications preview"
                >
                    <Bell size={21} />
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
                </button>

                <div className="h-9 w-px bg-gray-200" />

                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                        <UserCircle size={25} />
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-gray-800">
                            {user?.name || "Citizen"}
                        </p>
                        <p className="text-xs text-gray-400">Citizen</p>
                    </div>
                    <ChevronDown size={16} className="hidden sm:block text-gray-400" />
                </div>
            </div>
        </header>
    );
}

export default Navbar;
