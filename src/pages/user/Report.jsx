
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    AlertCircle,
    CheckCircle2,
    FileText,
    Send,
    Users,
} from "lucide-react";

import {
    addComplaint,
    supportComplaint,
} from "../../store/complaintSlice";

import ImageUploader from "../../components/layout/complaints/ImageUploader";
import LocationPicker from "../../components/layout/complaints/LocationPicker";
import AISuggestion from "../../components/layout/complaints/AISuggestion";

import { complaintCategories, generateAISuggestion } from "../../utils/complaintUtils";

const initialLocation = {
    address: "",
    latitude: null,
    longitude: null,
};

function Report() {
    const dispatch = useDispatch();

    const complaints = useSelector(
        (state) => state.complaints.complaints
    );

    const [formData, setFormData] = useState({
        category: "",
        description: "",
        severity: "Medium",
        image: "",
        location: initialLocation,
    });

    const [suggestion, setSuggestion] = useState(null);
    const [imageError, setImageError] = useState("");
    const [formError, setFormError] = useState("");
    const [submittedId, setSubmittedId] = useState("");

    const [supportedIds, setSupportedIds] = useState([]);

    // Find existing complaints in the same category
    const similarComplaints = useMemo(() => {
        if (!formData.category) return [];

        return complaints.filter(
            (complaint) =>
                complaint.category === formData.category
        );
    }, [complaints, formData.category]);

    const updateField = (field, value) => {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));

        setSuggestion(null);
        setFormError("");
    };

    // Generate mock AI suggestions
    const handleGenerateSuggestion = () => {
        if (!formData.category || !formData.description.trim()) {
            setFormError(
                "Select a category and enter a description before generating suggestions."
            );
            return;
        }

        const result = generateAISuggestion({
            category: formData.category,
            description: formData.description,
            severity: formData.severity,
        });

        setSuggestion(result);
        setFormError("");
    };

    // Apply suggestions to the form
    const handleApplySuggestion = () => {
        if (!suggestion) return;

        setFormData((previous) => ({
            ...previous,
            category: suggestion.suggestedCategory,
            severity: suggestion.suggestedSeverity,
        }));

        setSuggestion(null);
    };

    // Support an existing complaint
    const handleSupportComplaint = (complaintId) => {
        if (supportedIds.includes(complaintId)) return;

        dispatch(supportComplaint(complaintId));

        setSupportedIds((previous) => [
            ...previous,
            complaintId,
        ]);
    };

    // Submit complaint
    const handleSubmit = (event) => {
        event.preventDefault();
        setFormError("");
        setSubmittedId("");

        if (!formData.category) {
            setFormError("Please select a complaint category.");
            return;
        }

        if (formData.description.trim().length < 15) {
            setFormError(
                "Please enter at least 15 characters describing the problem."
            );
            return;
        }

        if (!formData.location.address.trim()) {
            setFormError("Please enter the complaint location.");
            return;
        }

        const complaintId = `FP-${new Date().getFullYear()}-${Math.floor(
            100000 + Math.random() * 900000
        )}`;

        const complaintData = {
            ...formData,
            description: formData.description.trim(),
            location: {
                ...formData.location,
                address: formData.location.address.trim(),
            },
            complaintId,
            createdBy: "USR001",
        };

        try {
            dispatch(addComplaint(complaintData));

            // Verify that browser storage accepted the updated complaint list.
            const savedData = JSON.parse(
                localStorage.getItem("fixproof_complaints") || "[]"
            );

            const isSaved = savedData.some(
                (item) => item.complaintId === complaintId
            );

            if (!isSaved) {
                throw new Error("Complaint could not be saved.");
            }

            setSubmittedId(complaintId);

            setFormData({
                category: "",
                description: "",
                severity: "Medium",
                image: "",
                location: initialLocation,
            });

            setSuggestion(null);
            setImageError("");
            setSupportedIds([]);
        } catch (error) {
            console.error("Complaint submission error:", error);

            setFormError(
                "Unable to save your complaint. Browser storage may be full. Try removing the photo or using a smaller image."
            );
        }
    };

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            {/* Page heading */}
            <div>
                <p className="mb-2 text-sm font-semibold text-blue-600">
                    CITIZEN SERVICES
                </p>

                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Report a Complaint
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Help improve your community by reporting a local problem.
                </p>
            </div>

            {/* Success message */}
            {submittedId && (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                    <div className="flex items-start gap-3">
                        <CheckCircle2
                            size={24}
                            className="mt-0.5 shrink-0 text-green-600"
                        />

                        <div>
                            <h2 className="font-bold text-green-800">
                                Complaint submitted successfully!
                            </h2>

                            <p className="mt-1 text-sm text-green-700">
                                Your demo complaint ID is:
                            </p>

                            <p className="mt-2 font-bold text-green-900">
                                {submittedId}
                            </p>

                            <p className="mt-2 text-xs text-green-700">
                                This is a frontend demo submission, not an official government complaint.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Main form */}
            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
                {/* Category */}
                <div>
                    <label
                        htmlFor="category"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Complaint Category *
                    </label>

                    <select
                        id="category"
                        value={formData.category}
                        onChange={(event) =>
                            updateField("category", event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="">Select a category</option>

                        {complaintCategories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Description */}
                <div>
                    <label
                        htmlFor="description"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Complaint Description *
                    </label>

                    <textarea
                        id="description"
                        rows={5}
                        maxLength={1000}
                        value={formData.description}
                        onChange={(event) =>
                            updateField("description", event.target.value)
                        }
                        placeholder="Describe the problem, its location and how it affects people..."
                        className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <p className="mt-1 text-right text-xs text-slate-400">
                        {formData.description.length}/1000 characters
                    </p>
                </div>

                {/* Severity */}
                <div>
                    <label className="mb-3 block text-sm font-semibold text-slate-700">
                        Complaint Severity *
                    </label>

                    <div className="grid grid-cols-3 gap-3">
                        {["Low", "Medium", "High"].map((severity) => {
                            const selected = formData.severity === severity;

                            return (
                                <button
                                    key={severity}
                                    type="button"
                                    onClick={() => updateField("severity", severity)}
                                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${selected
                                        ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                                        : "border-slate-200 text-slate-600 hover:border-blue-300"
                                        }`}
                                >
                                    {severity}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Image upload */}
                <div>
                    <label className="mb-3 block text-sm font-semibold text-slate-700">
                        Upload Complaint Photo
                    </label>

                    <ImageUploader
                        value={formData.image}
                        onChange={(image) => updateField("image", image)}
                        onError={setImageError}
                    />

                    {imageError && (
                        <p className="mt-2 text-sm text-red-600">
                            {imageError}
                        </p>
                    )}
                </div>

                {/* Location */}
                <div>
                    <label className="mb-3 block text-sm font-semibold text-slate-700">
                        Complaint Location *
                    </label>

                    <LocationPicker
                        value={formData.location}
                        onChange={(location) => updateField("location", location)}
                    />
                </div>

                {/* Mock AI suggestions */}
                <div className="space-y-3">
                    <button
                        type="button"
                        onClick={handleGenerateSuggestion}
                        className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                        ✨ Generate Smart Suggestions
                    </button>

                    <AISuggestion
                        suggestion={suggestion}
                        onApply={handleApplySuggestion}
                    />
                </div>

                {/* Similar complaints */}
                {formData.category && (
                    <div className="rounded-2xl border border-slate-200 p-5">
                        <div className="mb-4 flex items-center gap-2">
                            <Users size={20} className="text-blue-600" />

                            <h3 className="font-bold text-slate-800">
                                Similar Community Complaints
                            </h3>
                        </div>

                        {similarComplaints.length === 0 ? (
                            <p className="text-sm text-slate-500">
                                No existing complaints in this category yet.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {similarComplaints.slice(0, 3).map((complaint) => (
                                    <div
                                        key={complaint.id}
                                        className="flex flex-col justify-between gap-3 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center"
                                    >
                                        <div>
                                            <p className="font-semibold text-slate-800">
                                                {complaint.complaintId}
                                            </p>

                                            <p className="mt-1 text-sm text-slate-600">
                                                {complaint.description}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                {complaint.supportCount || 0} people supported
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            disabled={supportedIds.includes(complaint.id)}
                                            onClick={() =>
                                                handleSupportComplaint(complaint.id)
                                            }
                                            className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                                        >
                                            {supportedIds.includes(complaint.id)
                                                ? "Supported"
                                                : "Me Too"}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Error */}
                {formError && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={18} className="mt-0.5 shrink-0" />
                        <p>{formError}</p>
                    </div>
                )}

                {/* Submit */}
                <div className="border-t border-slate-100 pt-5">
                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto"
                    >
                        <Send size={18} />
                        Submit Complaint
                    </button>

                    <p className="mt-3 text-xs text-slate-400">
                        Fields marked with * are required. This demonstration stores data in your browser only.
                    </p>
                </div>
            </form>
        </div>
    );
}

export default Report;
