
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

// Demo complaints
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

// Demo notifications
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

// Demo statistics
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

// Complaint status styles
const statusStyles = {
    Pending: "bg-amber-50 text-amber-700",
    Assigned: "bg-purple-50 text-purple-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Verified: "bg-green-50 text-green-700",
};

function Home() {
    const user = useSelector((state) => state.auth.user);

    return (
        <div className="w-full min-w-0 space-y-5 sm:space-y-7">

            {/* Welcome Banner */}
            <section className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#0b1437] to-blue-700 p-5 text-white sm:flex-row sm:items-center sm:gap-6 sm:p-8">

                <div className="min-w-0">
                    <p className="mb-2 text-sm text-blue-200">
                        CITIZEN DASHBOARD
                    </p>

                    <h1 className="text-xl font-bold sm:text-3xl">
                        Hello, {user?.name?.split(" ")[0] || "Citizen"}!
                    </h1>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                        Help make your community better. Report civic problems
                        and track their progress from one place.
                    </p>
                </div>

                <div className="flex w-full items-center sm:w-auto">
                    <Link
                        to="/report"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 transition hover:bg-blue-50 sm:w-auto"
                    >
                        <Plus size={19} />
                        Report a Problem
                    </Link>
                </div>
            </section>

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-[#0b1437]">
                        Complaint Overview
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Summary of your complaint activity
                    </p>
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">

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
                                className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.label}
                                    </p>

                                    <div
                                        className={`shrink-0 rounded-xl p-3 ${colorClasses[stat.color]}`}
                                    >
                                        <Icon size={21} />
                                    </div>
                                </div>

                                <h3 className="mt-4 text-2xl font-bold text-[#0b1437] sm:mt-5 sm:text-3xl">
                                    {stat.value}
                                </h3>

                                <p className="mt-2 text-xs text-gray-400">
                                    {stat.note}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Complaint Statistics and Notifications */}
            <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">

                {/* Complaint Statistics */}
                <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:col-span-2 sm:p-6">

                    <div className="mb-6 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="font-bold text-[#0b1437]">
                                Complaint Statistics
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Your complaint status distribution
                            </p>
                        </div>

                        <FileText className="shrink-0 text-blue-500" size={22} />
                    </div>

                    <div className="space-y-5">
                        {[
                            {
                                label: "Verified",
                                value: 5,
                                total: 12,
                                color: "bg-green-500",
                            },
                            {
                                label: "In Progress",
                                value: 4,
                                total: 12,
                                color: "bg-blue-500",
                            },
                            {
                                label: "Pending",
                                value: 3,
                                total: 12,
                                color: "bg-amber-500",
                            },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="mb-2 flex justify-between gap-2 text-sm">
                                    <span className="font-medium text-gray-700">
                                        {item.label}
                                    </span>

                                    <span className="text-gray-500">
                                        {item.value} complaints
                                    </span>
                                </div>

                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{
                                            width: `${(item.value / item.total) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Notifications */}
                <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">

                    <div className="mb-5 flex items-center gap-2">
                        <Bell size={20} className="text-blue-600" />

                        <h2 className="font-bold text-[#0b1437]">
                            Recent Notifications
                        </h2>
                    </div>

                    <div className="space-y-5">
                        {notifications.map((notification, index) => {
                            const Icon = notification.icon;

                            return (
                                <div key={index} className="flex gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                        <Icon size={17} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-gray-800">
                                            {notification.title}
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            {notification.description}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {notification.time}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Recent Complaints */}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-6">
                    <div>
                        <h2 className="font-bold text-[#0b1437]">
                            Recent Complaints
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Your latest reported civic issues
                        </p>
                    </div>

                    <Link
                        to="/track"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
                    >
                        View all
                        <ArrowUpRight size={17} />
                    </Link>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left">

                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Complaint
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Location
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Date
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Severity
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {demoComplaints.map((complaint) => (
                                <tr
                                    key={complaint.id}
                                    className="transition hover:bg-gray-50/70"
                                >
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-semibold text-gray-800">
                                            {complaint.title}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {complaint.id} · {complaint.category}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <MapPin size={14} className="shrink-0" />
                                            {complaint.location}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <CalendarDays size={14} className="shrink-0" />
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
                                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[complaint.status] ||
                                                "bg-gray-100 text-gray-600"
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

            {/* Information Note */}
            <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3 sm:p-4">
                <AlertCircle
                    className="mt-0.5 shrink-0 text-blue-600"
                    size={19}
                />

                <p className="text-sm leading-6 text-blue-800">
                    This is a frontend demonstration. Complaint statistics,
                    notifications and recent complaints currently use sample data.
                </p>
            </div>

        </div>
    );
}

export default Home;
