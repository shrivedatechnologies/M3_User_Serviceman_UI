
import { X, MapPin, CalendarDays, Clock3, FileText } from "lucide-react";
import { getStatusStyle, getTimeline } from "../../../utils/statusUtils";
import ResolutionPanel from "./ResolutionPanel";
import DevResolutionSimulator from "./DevResolutionSimulator";

function ComplaintDetails({ complaint, onClose }) {
    if (!complaint) return null;

    const timeline = getTimeline(complaint);

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6">
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white p-5">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                            Complaint details
                        </p>
                        <h2 className="mt-1 text-lg font-bold text-slate-900">
                            {complaint.complaintId}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close complaint details"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="space-y-6 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-xl font-bold text-slate-900">
                            {complaint.category}
                        </h3>

                        <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                                complaint.status
                            )}`}
                        >
                            {complaint.status}
                        </span>
                    </div>

                    <div>
                        <p className="mb-2 text-sm font-semibold text-slate-700">
                            Description
                        </p>
                        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">
                            {complaint.description}
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl bg-slate-50 p-4">
                            <div className="flex items-center gap-2 text-slate-500">
                                <CalendarDays size={17} />
                                <span className="text-xs">Submitted</span>
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-800">
                                {formatDate(complaint.createdAt)}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <div className="flex items-center gap-2 text-slate-500">
                                <Clock3 size={17} />
                                <span className="text-xs">Last updated</span>
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-800">
                                {formatDate(complaint.updatedAt || complaint.createdAt)}
                            </p>
                        </div>
                    </div>

                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <MapPin size={17} />
                            Complaint location
                        </div>

                        <p className="text-sm text-slate-600">
                            {complaint.location?.address || "Address not provided"}
                        </p>

                        {complaint.location?.latitude != null &&
                            complaint.location?.longitude != null && (
                                <p className="mt-1 text-xs text-slate-500">
                                    {complaint.location.latitude.toFixed(6)},{" "}
                                    {complaint.location.longitude.toFixed(6)}
                                </p>
                            )}
                    </div>

                    {complaint.image && (
                        <div>
                            <p className="mb-2 text-sm font-semibold text-slate-700">
                                Complaint photo
                            </p>
                            <img
                                src={complaint.image}
                                alt="Submitted complaint"
                                className="max-h-72 w-full rounded-xl border border-slate-200 object-cover sm:max-w-md"
                            />
                        </div>
                    )}

                    <div>
                        <div className="mb-5 flex items-center gap-2">
                            <FileText size={19} className="text-blue-600" />
                            <h3 className="font-bold text-slate-900">
                                Complaint progress
                            </h3>
                        </div>

                        <div className="space-y-5">
                            {timeline.map((item, index) => (
                                <div key={`${item.status}-${index}`} className="relative flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                                            {index + 1}
                                        </div>

                                        {index !== timeline.length - 1 && (
                                            <div className="min-h-10 w-0.5 flex-1 bg-slate-200" />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1 pb-3">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                                item.status
                                            )}`}
                                        >
                                            {item.status}
                                        </span>

                                        <p className="mt-2 text-sm text-slate-700">
                                            {item.message}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            {formatDate(item.date)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            <ResolutionPanel complaint={complaint} />
                            <DevResolutionSimulator complaint={complaint} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ComplaintDetails;
