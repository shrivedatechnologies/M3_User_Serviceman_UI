
import { useSelector } from "react-redux";
import { Menu, Bell, ChevronDown, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar({ setIsOpen }) {
    const user = useSelector((state) => state.auth.user);

    const unreadCount = useSelector((state) =>
        state.complaints.notifications.filter(
            (notification) => !notification.isRead
        ).length
    );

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
                <Link
                    to="/notifications"
                    aria-label="Open notifications"
                    className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100"
                >
                    <Bell size={21} />

                    {unreadCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                            {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </Link>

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
