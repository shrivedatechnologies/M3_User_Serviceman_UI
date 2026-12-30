
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Bell } from "lucide-react";
import {
    ShieldCheck,
    LayoutDashboard,
    FilePlus2,
    ClipboardList,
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
];

function Sidebar({ isOpen, setIsOpen }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login", { replace: true });
    };

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside
                className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-[#0b1437] text-white flex flex-col transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    }`}
            >
                <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                            <ShieldCheck size={25} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">FixProof</h1>
                            <p className="text-xs text-blue-300">Citizen Portal</p>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden text-blue-200"
                        aria-label="Close navigation"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="px-5 pt-8 pb-3">
                    <p className="text-xs uppercase tracking-widest text-blue-300 font-semibold">
                        Main Menu
                    </p>
                </div>

                <nav className="px-4 space-y-2 flex-1">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                                        : "text-blue-100 hover:bg-white/10"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                <span className="font-medium text-sm">{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <div className="bg-white/5 rounded-xl p-4 mb-3">
                        <p className="text-sm font-semibold">Need assistance?</p>
                        <p className="text-xs text-blue-200 mt-1">
                            Your community matters.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-red-500/10 rounded-xl transition"
                    >
                        <LogOut size={19} />
                        <span className="text-sm font-medium">Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
