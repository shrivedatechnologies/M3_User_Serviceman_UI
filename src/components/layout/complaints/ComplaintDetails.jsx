
import { useEffect } from "react";
import {
    X,
    MapPin,
    CalendarDays,
    Clock3,
    FileText,
} from "lucide-react";

import {
    getStatusStyle,
    getTimeline,
} from "../../../utils/statusUtils";

import ResolutionPanel from "./ResolutionPanel";
import DevResolutionSimulator from "./DevResolutionSimulator";

function ComplaintDetails({ complaint, onClose }) {
    useEffect(() => {
        if (!complaint) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, [complaint, onClose]);

    if (!complaint) return null;

    const timeline = getTimeline(complaint) || [];

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-2 sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="complaint-details-title"
                className="flex max-h-[95dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-h-[90dvh]"
            >

                {/* Modal header */}
                <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                            Complaint details
                        </p>

                        <h2
                            id="complaint-details-title"
                            className="mt-1 break-all text-base font-bold text-slate-900 sm:text-lg"
                        >
                            {complaint.complaintId}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close complaint details"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Modal content */}
                <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-4 sm:p-6">

                    {/* Category and status */}
                    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="break-words text-lg font-bold text-slate-900 sm:text-xl">
                            {complaint.category}
                        </h3>

                        <span
                            className={`w-fit max-w-full rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                                complaint.status
                            )}`}
                        >
                            {complaint.status || "Pending"}
                        </span>
                    </div>

                    {/* Description */}
                    <section className="min-w-0">
                        <p className="mb-2 text-sm font-semibold text-slate-700">
                            Description
                        </p>

                        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                            {complaint.description}
                        </p>
                    </section>

                    {/* Dates */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

                        <div className="min-w-0 rounded-xl bg-slate-50 p-4">
                            <div className="flex items-center gap-2 text-slate-500">
                                <CalendarDays size={17} className="shrink-0" />

                                <span className="text-xs">
                                    Submitted
                                </span>
                            </div>

                            <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                                {formatDate(complaint.createdAt)}
                            </p>
                        </div>

                        <div className="min-w-0 rounded-xl bg-slate-50 p-4">
                            <div className="flex items-center gap-2 text-slate-500">
                                <Clock3 size={17} className="shrink-0" />

                                <span className="text-xs">
                                    Last updated
                                </span>
                            </div>

                            <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                                {formatDate(
                                    complaint.updatedAt || complaint.createdAt
                                )}
                            </p>
                        </div>
                    </div>

                    {/* Location */}
                    <section className="min-w-0">
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <MapPin
                                size={17}
                                className="shrink-0 text-blue-600"
                            />

                            Complaint location
                        </div>

                        <p className="break-words text-sm leading-6 text-slate-600">
                            {complaint.location?.address ||
                                "Address not provided"}
                        </p>

                        {complaint.location?.latitude != null &&
                            complaint.location?.longitude != null && (
                                <p className="mt-2 break-all text-xs text-slate-500">
                                    Coordinates:{" "}
                                    {Number(complaint.location.latitude).toFixed(6)},{" "}
                                    {Number(complaint.location.longitude).toFixed(6)}
                                </p>
                            )}
                    </section>

                    {/* Complaint image */}
                    {complaint.image && (
                        <section className="min-w-0">
                            <p className="mb-2 text-sm font-semibold text-slate-700">
                                Complaint photo
                            </p>

                            <img
                                src={complaint.image}
                                alt="Submitted complaint"
                                className="max-h-64 w-full rounded-xl border border-slate-200 bg-slate-50 object-contain sm:max-h-80 sm:max-w-md"
                            />
                        </section>
                    )}

                    {/* Complaint timeline */}
                    <section className="min-w-0">
                        <div className="mb-5 flex items-center gap-2">
                            <FileText
                                size={19}
                                className="shrink-0 text-blue-600"
                            />

                            <h3 className="font-bold text-slate-900">
                                Complaint progress
                            </h3>
                        </div>

                        {timeline.length === 0 ? (
                            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                                No progress updates available yet.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {timeline.map((item, index) => (
                                    <div
                                        key={`${item.status}-${index}`}
                                        className="relative flex min-w-0 gap-3"
                                    >
                                        {/* Timeline indicator */}
                                        <div className="flex shrink-0 flex-col items-center">
                                            <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                                                {index + 1}
                                            </div>

                                            {index !== timeline.length - 1 && (
                                                <div className="min-h-10 w-0.5 flex-1 bg-slate-200" />
                                            )}
                                        </div>

                                        {/* Timeline information */}
                                        <div className="min-w-0 flex-1 pb-4">
                                            <span
                                                className={`inline-flex max-w-full rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                                    item.status
                                                )}`}
                                            >
                                                {item.status}
                                            </span>

                                            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
                                                {item.message}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-400">
                                                {formatDate(item.date)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Resolution verification */}
                    <div className="min-w-0 border-t border-slate-100 pt-5">
                        <ResolutionPanel complaint={complaint} />
                    </div>

                    {/* Development-only simulator */}
                    <div className="min-w-0">
                        <DevResolutionSimulator complaint={complaint} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ComplaintDetails;
