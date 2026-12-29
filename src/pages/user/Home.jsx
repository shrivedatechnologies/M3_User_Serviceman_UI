
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    FileText,
    Clock3,
    LoaderCircle,
    CheckCircle2,
    Plus,
    ArrowUpRight,
    MapPin,
    CalendarDays,
    Bell,
    AlertCircle,
} from "lucide-react";

const demoComplaints = [
    {
        id: "FP-2026-001",
        title: "Garbage accumulation near main road",
        category: "Garbage Dump",
        location: "Solapur, Maharashtra",
        date: "28 Dec 2026",
        status: "In Progress",
        severity: "High",
    },
    {
        id: "FP-2026-002",
        title: "Streetlight not working",
        category: "Streetlight",
        location: "Hotgi Road, Solapur",
        date: "26 Dec 2026",
        status: "Pending",
        severity: "Medium",
    },
    {
        id: "FP-2026-003",
        title: "Water leakage on the street",
        category: "Water Leak",
        location: "Vijapur Road, Solapur",
        date: "22 Dec 2026",
        status: "Verified",
        severity: "Low",
    },
];

const notifications = [
    {
        title: "Complaint update",
        description: "Your garbage complaint is now In Progress.",
        time: "Today",
        icon: Bell,
    },
    {
        title: "Complaint received",
        description: "Your streetlight complaint has been registered.",
        time: "2 days ago",
        icon: CheckCircle2,
    },
];

const stats = [
    {
        label: "Total Complaints",
        value: "12",
        icon: FileText,
        color: "blue",
        note: "All submitted complaints",
    },
    {
        label: "Pending",
        value: "03",
        icon: Clock3,
        color: "amber",
        note: "Waiting for assignment",
    },
    {
        label: "In Progress",
        value: "04",
        icon: LoaderCircle,
        color: "cyan",
        note: "Work currently underway",
    },
    {
        label: "Resolved",
        value: "05",
        icon: CheckCircle2,
        color: "green",
        note: "Successfully verified",
    },
];

const statusStyles = {
    Pending: "bg-amber-50 text-amber-700",
    Assigned: "bg-purple-50 text-purple-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Verified: "bg-green-50 text-green-700",
};

function Home() {
    const user = useSelector((state) => state.auth.user);

    return (
        <div className="space-y-7">
            {/* Welcome banner */}
            <section className="rounded-2xl bg-gradient-to-r from-[#0b1437] to-blue-700 p-6 sm:p-8 text-white flex flex-col sm:flex-row justify-between gap-6">
                <div>
                    <p className="text-blue-200 text-sm mb-2">
                        CITIZEN DASHBOARD
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold">
                        Hello, {user?.name?.split(" ")[0] || "Citizen"}!
                    </h1>
                    <p className="text-blue-100 mt-3 max-w-xl text-sm sm:text-base">
                        Help make your community better. Report civic problems
                        and track their progress from one place.
                    </p>
                </div>

                <div className="flex items-center">
                    <Link
                        to="/report"
                        className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
                    >
                        <Plus size={19} />
                        Report a Problem
                    </Link>
                </div>
            </section>

            {/* Statistics */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-bold text-[#0b1437]">
                            Complaint Overview
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Summary of your complaint activity
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        const colorClasses = {
                            blue: "bg-blue-50 text-blue-600",
                            amber: "bg-amber-50 text-amber-600",
                            cyan: "bg-cyan-50 text-cyan-600",
                            green: "bg-green-50 text-green-600",
                        };

                        return (
                            <div
                                key={stat.label}
                                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                            >
                                <div className="flex justify-between items-center">
                                    <p className="text-sm text-gray-500 font-medium">
                                        {stat.label}
                                    </p>
                                    <div className={`p-3 rounded-xl ${colorClasses[stat.color]}`}>
                                        <Icon size={21} />
                                    </div>
                                </div>
                                <h3 className="text-3xl font-bold text-[#0b1437] mt-5">
                                    {stat.value}
                                </h3>
                                <p className="text-xs text-gray-400 mt-2">{stat.note}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Complaint statistics */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-bold text-[#0b1437]">
                                Complaint Statistics
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                Your complaint status distribution
                            </p>
                        </div>
                        <FileText className="text-blue-500" size={22} />
                    </div>

                    <div className="space-y-5">
                        {[
                            { label: "Verified", value: 5, total: 12, color: "bg-green-500" },
                            { label: "In Progress", value: 4, total: 12, color: "bg-blue-500" },
                            { label: "Pending", value: 3, total: 12, color: "bg-amber-500" },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-medium text-gray-700">
                                        {item.label}
                                    </span>
                                    <span className="text-gray-500">
                                        {item.value} complaints
                                    </span>
                                </div>
                                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{ width: `${(item.value / item.total) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-5">
                        <Bell size={20} className="text-blue-600" />
                        <h2 className="font-bold text-[#0b1437]">Recent Notifications</h2>
                    </div>

                    <div className="space-y-5">
                        {notifications.map((notification, index) => {
                            const Icon = notification.icon;

                            return (
                                <div key={index} className="flex gap-3">
                                    <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                        <Icon size={17} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">
                                            {notification.title}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1 leading-5">
                                            {notification.description}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {notification.time}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Recent complaints */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <div>
                        <h2 className="font-bold text-[#0b1437]">
                            Recent Complaints
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Your latest reported civic issues
                        </p>
                    </div>

                    <Link
                        to="/track"
                        className="inline-flex items-center gap-2 text-sm text-blue-600 font-semibold hover:text-blue-800"
                    >
                        View all <ArrowUpRight size={17} />
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Complaint</th>
                                <th className="px-6 py-4 font-semibold">Location</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Severity</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {demoComplaints.map((complaint) => (
                                <tr key={complaint.id} className="hover:bg-gray-50/70">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-sm text-gray-800">
                                            {complaint.title}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {complaint.id} · {complaint.category}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <MapPin size={14} />
                                            {complaint.location}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <CalendarDays size={14} />
                                            {complaint.date}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span
                                            className={
                                                complaint.severity === "High"
                                                    ? "text-red-600"
                                                    : complaint.severity === "Medium"
                                                        ? "text-amber-600"
                                                        : "text-green-600"
                                            }
                                        >
                                            {complaint.severity}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyles[complaint.status]
                                                }`}
                                        >
                                            {complaint.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Information note */}
            <div className="flex items-start gap-3 rounded-xl bg-blue-50 border border-blue-100 p-4">
                <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={19} />
                <p className="text-sm text-blue-800">
                    This is a frontend demonstration. Complaint statistics,
                    notifications and recent complaints currently use sample data.
                </p>
            </div>
        </div>
    );
}

export default Home;
