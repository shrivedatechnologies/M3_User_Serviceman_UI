
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
    ShieldCheck,
    LayoutDashboard,
    FilePlus2,
    ClipboardList,
    Bell,
    LogOut,
    X,
} from "lucide-react";
import { logout } from "../../store/authSlice";

const navigation = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Report Complaint",
        path: "/report",
        icon: FilePlus2,
    },
    {
        name: "Track Complaints",
        path: "/track",
        icon: ClipboardList,
    },
    {
        name: "Notifications",
        path: "/notifications",
        icon: Bell,
    },
];

function Sidebar({ isOpen, setIsOpen }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        setIsOpen(false);
        dispatch(logout());
        navigate("/login", { replace: true });
    };

    const handleNavigation = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                id="citizen-sidebar"
                aria-label="Citizen navigation"
                className={`
                    fixed left-0 top-0 z-50
                    flex h-dvh w-[min(18rem,85vw)] flex-col
                    overflow-y-auto bg-[#0b1437] text-white
                    transition-transform duration-300 ease-in-out
                    lg:sticky lg:top-0 lg:h-screen lg:w-72
                    lg:shrink-0 lg:translate-x-0
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                {/* Brand */}
                <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                            <ShieldCheck size={25} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">FixProof</h1>
                            <p className="text-xs text-blue-300">
                                Citizen Portal
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="rounded-lg p-2 text-blue-200 transition hover:bg-white/10 lg:hidden"
                        aria-label="Close navigation"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation heading */}
                <div className="px-5 pb-3 pt-8">
                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                        Main Menu
                    </p>
                </div>

                {/* Navigation links */}
                <nav className="flex-1 space-y-2 px-4 pb-6">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={handleNavigation}
                                className={({ isActive }) =>
                                    `flex min-h-11 items-center gap-3 rounded-xl px-4 py-3 transition ${isActive
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                                        : "text-blue-100 hover:bg-white/10"
                                    }`
                                }
                            >
                                <Icon size={20} />

                                <span className="text-sm font-medium">
                                    {item.name}
                                </span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Assistance and logout */}
                <div className="shrink-0 border-t border-white/10 p-4">
                    <div className="mb-3 rounded-xl bg-white/5 p-4">
                        <p className="text-sm font-semibold">
                            Need assistance?
                        </p>

                        <p className="mt-1 text-xs text-blue-200">
                            Your community matters.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-300 transition hover:bg-red-500/10"
                    >
                        <LogOut size={19} />

                        <span className="text-sm font-medium">
                            Logout
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
