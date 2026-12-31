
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

    // Filter complaints by status and search text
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

    // Calculate complaint counts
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

    // Format complaint date
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Reset search and filters
    const clearFilters = () => {
        setSearch("");
        setActiveFilter("All");
    };

    return (
        <div className="mx-auto w-full max-w-6xl space-y-5 sm:space-y-6">

            {/* Page heading */}
            <div className="min-w-0">
                <p className="mb-2 text-xs font-semibold tracking-wider text-blue-600 sm:text-sm">
                    CITIZEN SERVICES
                </p>

                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Track Complaints
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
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
                        aria-pressed={activeFilter === status}
                        className={`min-w-0 rounded-2xl border p-3 text-left transition sm:p-4 ${activeFilter === status
                                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                                : "border-slate-200 bg-white hover:border-blue-300"
                            }`}
                    >
                        <p className="break-words text-xs font-medium text-slate-500">
                            {status === "All" ? "Total Complaints" : status}
                        </p>

                        <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
                            {counts[status]}
                        </p>
                    </button>
                ))}
            </div>

            {/* Search and filters */}
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">

                {/* Search input */}
                <div className="relative">
                    <label htmlFor="complaint-search" className="sr-only">
                        Search complaints
                    </label>

                    <Search
                        size={19}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        id="complaint-search"
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by ID, category or description..."
                        className="min-h-12 w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                {/* Status filters */}
                <div className="mt-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <FileText size={15} />
                        Filter by status
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {complaintStatuses.map((status) => (
                            <button
                                key={status}
                                type="button"
                                onClick={() => setActiveFilter(status)}
                                aria-pressed={activeFilter === status}
                                className={`min-h-9 shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${activeFilter === status
                                        ? "bg-blue-600 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Complaint list */}
            <div className="min-w-0">

                {/* List heading */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                        Your Complaints
                    </h2>

                    <span className="text-xs text-slate-500 sm:text-sm">
                        {filteredComplaints.length} result(s)
                    </span>
                </div>

                {/* Empty states */}
                {filteredComplaints.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center sm:px-6">

                        {complaints.length === 0 ? (
                            <>
                                <ClipboardList
                                    size={42}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="mt-4 font-bold text-slate-800">
                                    No complaints submitted yet
                                </h3>

                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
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

                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                    Try another search term or status filter.
                                </p>

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="mt-4 rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                                >
                                    Clear filters
                                </button>
                            </>
                        )}
                    </div>
                ) : (

                    /* Complaint cards */
                    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
                        {filteredComplaints.map((complaint) => (
                            <article
                                key={complaint.id || complaint.complaintId}
                                className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                            >
                                <div className="flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:p-5">

                                    {/* Complaint image */}
                                    {complaint.image && (
                                        <img
                                            src={complaint.image}
                                            alt={`Photo for complaint ${complaint.complaintId}`}
                                            className="h-44 w-full shrink-0 rounded-xl bg-slate-100 object-cover sm:h-28 sm:w-28"
                                        />
                                    )}

                                    {/* Complaint information */}
                                    <div className="min-w-0 flex-1">

                                        {/* ID and status */}
                                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                                            <span className="break-all text-xs font-bold text-blue-600">
                                                {complaint.complaintId}
                                            </span>

                                            <span
                                                className={`max-w-full rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                                    complaint.status
                                                )}`}
                                            >
                                                {complaint.status || "Pending"}
                                            </span>
                                        </div>

                                        {/* Category */}
                                        <h3 className="mt-3 break-words font-bold text-slate-900">
                                            {complaint.category}
                                        </h3>

                                        {/* Description */}
                                        <p className="mt-1 line-clamp-2 break-words text-sm leading-6 text-slate-500">
                                            {complaint.description}
                                        </p>

                                        {/* Date and location */}
                                        <div className="mt-3 flex min-w-0 flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:flex-wrap sm:gap-x-4">
                                            <span className="flex min-w-0 items-start gap-1">
                                                <CalendarDays
                                                    size={14}
                                                    className="mt-0.5 shrink-0"
                                                />
                                                <span>
                                                    {formatDate(complaint.createdAt)}
                                                </span>
                                            </span>

                                            <span className="flex min-w-0 items-start gap-1">
                                                <MapPin
                                                    size={14}
                                                    className="mt-0.5 shrink-0"
                                                />
                                                <span className="break-words">
                                                    {complaint.location?.address ||
                                                        "Location unavailable"}
                                                </span>
                                            </span>
                                        </div>

                                        {/* View details */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedComplaint(complaint)
                                            }
                                            className="mt-4 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 sm:w-fit"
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

            {/* Complaint details modal */}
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
