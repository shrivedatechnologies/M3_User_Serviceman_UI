
import { useSelector } from "react-redux";
import { Menu, Bell, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar({ setIsOpen }) {
    const user = useSelector((state) => state.auth.user);

    const unreadCount = useSelector((state) =>
        state.complaints.notifications.filter(
            (notification) => !notification.isRead
        ).length
    );

    return (
        <header className="sticky top-0 z-30 flex h-16 sm:h-20 items-center justify-between gap-3 border-b border-gray-100 bg-white px-3 sm:px-6 lg:px-8">

            {/* Left section */}
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">

                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="shrink-0 rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden"
                    aria-label="Open navigation"
                    aria-controls="citizen-sidebar"
                >
                    <Menu size={23} />
                </button>

                <div className="min-w-0">
                    <p className="truncate text-xs sm:text-sm text-gray-400">
                        Citizen Portal
                    </p>

                    <h2 className="truncate text-base sm:text-lg font-bold text-[#0b1437]">
                        Welcome back!
                    </h2>
                </div>
            </div>

            {/* Right section */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-5">

                {/* Notifications */}
                <Link
                    to="/notifications"
                    aria-label={`Notifications, ${unreadCount} unread`}
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100"
                >
                    <Bell size={21} />

                    {unreadCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                            {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </Link>

                <div className="hidden h-9 w-px bg-gray-200 sm:block" />

                {/* User profile */}
                <div className="flex min-w-0 items-center gap-2">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
                        <UserCircle size={25} />
                    </div>

                    <div className="hidden min-w-0 sm:block">
                        <p className="max-w-32 truncate text-sm font-semibold text-gray-800">
                            {user?.name || "Citizen"}
                        </p>

                        <p className="text-xs text-gray-400">
                            Citizen
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
