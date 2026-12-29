
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
    Search,
    FileText,
    CalendarDays,
    MapPin,
    Eye,
    ClipboardList,
    FilterX,
} from "lucide-react";

import ComplaintDetails from "../../components/layout/complaints/ComplaintDetails";
import {
    complaintStatuses,
    getStatusStyle,
} from "../../utils/statusUtils";

function Track() {
    const complaints = useSelector(
        (state) => state.complaints.complaints
    );

    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    const filteredComplaints = useMemo(() => {
        return complaints.filter((complaint) => {
            const matchesFilter =
                activeFilter === "All" ||
                complaint.status === activeFilter;

            const searchText = search.toLowerCase().trim();

            const matchesSearch =
                !searchText ||
                complaint.complaintId?.toLowerCase().includes(searchText) ||
                complaint.description?.toLowerCase().includes(searchText) ||
                complaint.category?.toLowerCase().includes(searchText);

            return matchesFilter && matchesSearch;
        });
    }, [complaints, search, activeFilter]);

    const counts = useMemo(() => {
        return {
            All: complaints.length,
            Pending: complaints.filter(
                (item) => item.status === "Pending"
            ).length,
            "In Progress": complaints.filter(
                (item) => item.status === "In Progress"
            ).length,
            Resolved: complaints.filter(
                (item) => item.status === "Resolved"
            ).length,
            Rejected: complaints.filter(
                (item) => item.status === "Rejected"
            ).length,
        };
    }, [complaints]);

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Heading */}
            <div>
                <p className="mb-2 text-sm font-semibold text-blue-600">
                    CITIZEN SERVICES
                </p>

                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Track Complaints
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    View your submitted complaints and follow their progress.
                </p>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {complaintStatuses.map((status) => (
                    <button
                        key={status}
                        type="button"
                        onClick={() => setActiveFilter(status)}
                        className={`rounded-2xl border p-4 text-left transition ${activeFilter === status
                            ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                            : "border-slate-200 bg-white hover:border-blue-300"
                            }`}
                    >
                        <p className="text-xs font-medium text-slate-500">
                            {status === "All" ? "Total Complaints" : status}
                        </p>

                        <p className="mt-2 text-2xl font-bold text-slate-900">
                            {counts[status]}
                        </p>
                    </button>
                ))}
            </div>

            {/* Search and filters */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="relative">
                    <Search
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by complaint ID, category or description..."
                        className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="mr-1 flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <FileText size={15} />
                        Filter:
                    </span>

                    {complaintStatuses.map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => setActiveFilter(status)}
                            className={`rounded-full px-3 py-2 text-xs font-semibold transition ${activeFilter === status
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Complaint list */}
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-bold text-slate-900">
                        Your Complaints
                    </h2>

                    <span className="text-xs text-slate-500">
                        {filteredComplaints.length} result(s)
                    </span>
                </div>

                {filteredComplaints.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                        {complaints.length === 0 ? (
                            <>
                                <ClipboardList
                                    size={42}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="mt-4 font-bold text-slate-800">
                                    No complaints submitted yet
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    Your submitted complaints will appear here.
                                </p>
                            </>
                        ) : (
                            <>
                                <FilterX
                                    size={42}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="mt-4 font-bold text-slate-800">
                                    No matching complaints
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    Try another search term or status filter.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setActiveFilter("All");
                                    }}
                                    className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
                                >
                                    Clear filters
                                </button>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-4 lg:grid-cols-2">
                        {filteredComplaints.map((complaint) => (
                            <article
                                key={complaint.id}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                            >
                                <div className="flex flex-col gap-4 p-5 sm:flex-row">
                                    {complaint.image && (
                                        <img
                                            src={complaint.image}
                                            alt="Complaint"
                                            className="h-28 w-full rounded-xl object-cover sm:w-28"
                                        />
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-blue-600">
                                                {complaint.complaintId}
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                                    complaint.status
                                                )}`}
                                            >
                                                {complaint.status || "Pending"}
                                            </span>
                                        </div>

                                        <h3 className="mt-3 font-bold text-slate-900">
                                            {complaint.category}
                                        </h3>

                                        <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                                            {complaint.description}
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
                                            <span className="flex items-center gap-1">
                                                <CalendarDays size={14} />
                                                {formatDate(complaint.createdAt)}
                                            </span>

                                            <span className="flex items-center gap-1">
                                                <MapPin size={14} />
                                                {complaint.location?.address || "Location unavailable"}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setSelectedComplaint(complaint)}
                                            className="mt-4 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                                        >
                                            <Eye size={16} />
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

            {/* Details modal */}
            {selectedComplaint && (
                <ComplaintDetails
                    complaint={selectedComplaint}
                    onClose={() => setSelectedComplaint(null)}
                />
            )}
        </div>
    );
}

export default Track;
