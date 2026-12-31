
import { useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    AlertCircle,
    CheckCircle2,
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
import LocationMap from "../../components/layout/complaints/LocationMap";

import {
    complaintCategories,
    generateAISuggestion,
} from "../../utils/complaintUtils";

const initialLocation = {
    address: "",
    latitude: null,
    longitude: null,
};

const initialFormData = {
    category: "",
    description: "",
    severity: "Medium",
    image: "",
    location: initialLocation,
};

function Report() {
    const dispatch = useDispatch();

    const complaints = useSelector(
        (state) => state.complaints.complaints
    );

    const [formData, setFormData] = useState(initialFormData);
    const [suggestion, setSuggestion] = useState(null);
    const [imageError, setImageError] = useState("");
    const [formError, setFormError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [submittedId, setSubmittedId] = useState("");
    const [supportedIds, setSupportedIds] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDetectingLocation, setIsDetectingLocation] = useState(false);
    const [locationMessage, setLocationMessage] = useState("");


    // Prevent rapid repeated submissions.
    const submitLock = useRef(false);

    // References for focusing invalid fields.
    const categoryRef = useRef(null);
    const descriptionRef = useRef(null);

    // Find existing complaints in the same category.
    const similarComplaints = useMemo(() => {
        if (!formData.category) return [];

        return complaints.filter(
            (complaint) =>
                complaint.category === formData.category
        );
    }, [complaints, formData.category]);

    // Update form fields.
    const updateField = (field, value) => {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));

        setSuggestion(null);
        setFormError("");

        setFieldErrors((previous) => ({
            ...previous,
            [field]: "",
        }));
    };

    // Generate mock AI suggestions.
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

    // Apply suggestions to the form.
    const handleApplySuggestion = () => {
        if (!suggestion) return;

        setFormData((previous) => ({
            ...previous,
            category: suggestion.suggestedCategory,
            severity: suggestion.suggestedSeverity,
        }));

        setFieldErrors((previous) => ({
            ...previous,
            category: "",
        }));

        setSuggestion(null);
        setFormError("");
    };

    // Support an existing complaint.
    const handleSupportComplaint = (complaintId) => {
        if (supportedIds.includes(complaintId)) return;

        dispatch(supportComplaint(complaintId));

        setSupportedIds((previous) => [
            ...previous,
            complaintId,
        ]);
    };

    // Validate form fields.
    const validateForm = () => {
        const errors = {};

        if (!formData.category) {
            errors.category = "Please select a complaint category.";
        }

        if (formData.description.trim().length < 15) {
            errors.description =
                "Description must contain at least 15 characters.";
        }

        if (!formData.location.address.trim()) {
            errors.location = "Please enter the complaint location.";
        }

        if (imageError) {
            errors.image = imageError;
        }

        if (!formData.image) {
            errors.image = "Please upload a complaint photo.";
        } else if (imageError) {
            errors.image = imageError;
        }

        setFieldErrors(errors);

        return errors;
    };

    // Submit complaint.
    const handleSubmit = (event) => {
        event.preventDefault();

        if (submitLock.current) return;

        setFormError("");
        setSubmittedId("");

        const errors = validateForm();

        if (Object.keys(errors).length > 0) {
            setFormError(
                "Please correct the highlighted fields before submitting."
            );

            if (errors.category) {
                categoryRef.current?.focus();
            } else if (errors.description) {
                descriptionRef.current?.focus();
            }

            return;
        }

        submitLock.current = true;
        setIsSubmitting(true);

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
            setFormData(initialFormData);
            setSuggestion(null);
            setImageError("");

            setFieldErrors({});
            setSupportedIds([]);
        } catch (error) {
            console.error("Complaint submission error:", error);

            setFormError(
                "Unable to save your complaint. Browser storage may be full. Try removing the photo or using a smaller image."
            );
        } finally {
            submitLock.current = false;
            setIsSubmitting(false);
        }
    };

    const detectUserLocation = () => {
        if (!navigator.geolocation) {
            setLocationMessage(
                "Geolocation is not supported by your browser."
            );
            return;
        }

        setIsDetectingLocation(true);
        setLocationMessage("Detecting your location...");

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                setFormData((previous) => ({
                    ...previous,
                    location: {
                        ...previous.location,
                        latitude,
                        longitude,
                    },
                }));

                setIsDetectingLocation(false);

                setLocationMessage(
                    "Location detected successfully!"
                );

                console.log("Latitude:", latitude);
                console.log("Longitude:", longitude);
            },

            (error) => {
                setIsDetectingLocation(false);

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        setLocationMessage(
                            "Location permission denied. Please allow location access."
                        );
                        break;

                    case error.POSITION_UNAVAILABLE:
                        setLocationMessage(
                            "Your location is currently unavailable."
                        );
                        break;

                    case error.TIMEOUT:
                        setLocationMessage(
                            "Location request timed out. Please try again."
                        );
                        break;

                    default:
                        setLocationMessage(
                            "Unable to detect your location."
                        );
                }
            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0,
            }
        );
    };

    return (
        <div className="mx-auto w-full max-w-5xl space-y-5 sm:space-y-6">

            {/* Page heading */}
            <div className="min-w-0">
                <p className="mb-2 text-xs font-semibold tracking-wider text-blue-600 sm:text-sm">
                    CITIZEN SERVICES
                </p>

                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Report a Complaint
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Help improve your community by reporting a local problem.
                </p>
            </div>

            {/* Success message */}
            {submittedId && (
                <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-green-200 bg-green-50 p-4 sm:p-5"
                >
                    <div className="flex items-start gap-3">
                        <CheckCircle2
                            size={24}
                            className="mt-0.5 shrink-0 text-green-600"
                        />

                        <div className="min-w-0">
                            <h2 className="font-bold text-green-800">
                                Complaint submitted successfully!
                            </h2>

                            <p className="mt-1 text-sm text-green-700">
                                Your demo complaint ID is:
                            </p>

                            <p className="mt-2 break-all font-bold text-green-900">
                                {submittedId}
                            </p>

                            <p className="mt-2 text-xs leading-5 text-green-700">
                                This is a frontend demo submission, not an official government complaint.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Main form */}
            <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Report a complaint form"
                className="min-w-0 space-y-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8"
            >

                {/* Category */}
                <div className="min-w-0">
                    <label
                        htmlFor="category"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Complaint Category *
                    </label>

                    <select
                        ref={categoryRef}
                        id="category"
                        name="category"
                        required
                        value={formData.category}
                        aria-invalid={Boolean(fieldErrors.category)}
                        aria-describedby={
                            fieldErrors.category
                                ? "category-error"
                                : undefined
                        }
                        onChange={(event) =>
                            updateField("category", event.target.value)
                        }
                        className={`min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-blue-100 ${fieldErrors.category
                            ? "border-red-500 focus-visible:border-red-500"
                            : "border-slate-300 focus-visible:border-blue-500"
                            }`}
                    >
                        <option value="">Select a category</option>

                        {complaintCategories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    {fieldErrors.category && (
                        <p
                            id="category-error"
                            role="alert"
                            className="mt-2 text-xs font-medium text-red-600"
                        >
                            {fieldErrors.category}
                        </p>
                    )}
                </div>

                {/* Description */}
                <div className="min-w-0">
                    <label
                        htmlFor="description"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Complaint Description *
                    </label>

                    <textarea
                        ref={descriptionRef}
                        id="description"
                        name="description"
                        rows={5}
                        maxLength={1000}
                        required
                        value={formData.description}
                        aria-invalid={Boolean(fieldErrors.description)}
                        aria-describedby={
                            fieldErrors.description
                                ? "description-error description-count"
                                : "description-count"
                        }
                        onChange={(event) =>
                            updateField("description", event.target.value)
                        }
                        placeholder="Describe the problem, its location and how it affects people..."
                        className={`min-h-32 w-full resize-y rounded-xl border px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-100 ${fieldErrors.description
                            ? "border-red-500 focus-visible:border-red-500"
                            : "border-slate-300 focus-visible:border-blue-500"
                            }`}
                    />

                    {fieldErrors.description && (
                        <p
                            id="description-error"
                            role="alert"
                            className="mt-2 text-xs font-medium text-red-600"
                        >
                            {fieldErrors.description}
                        </p>
                    )}

                    <p
                        id="description-count"
                        className="mt-1 text-right text-xs text-slate-400"
                    >
                        {formData.description.length}/1000 characters
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Enter at least 15 characters.
                    </p>
                </div>

                {/* Severity */}
                <fieldset className="min-w-0">
                    <legend className="mb-3 text-sm font-semibold text-slate-700">
                        Complaint Severity *
                    </legend>

                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {["Low", "Medium", "High"].map((severity) => {
                            const selected = formData.severity === severity;

                            return (
                                <button
                                    key={severity}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() =>
                                        updateField("severity", severity)
                                    }
                                    className={`min-h-11 rounded-xl border px-2 py-3 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:px-3 sm:text-sm ${selected
                                        ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                                        : "border-slate-200 text-slate-600 hover:border-blue-300"
                                        }`}
                                >
                                    {severity}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

                {/* Image upload */}

                <fieldset className="min-w-0">
                    <legend className="mb-3 text-sm font-semibold text-slate-700">
                        Upload Photo & Detect Location *
                    </legend>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        {/* Photo uploader */}
                        <div>
                            <ImageUploader
                                value={formData.image}
                                onChange={(image) => {
                                    updateField("image", image);
                                    setImageError("");

                                    if (image) {
                                        detectUserLocation();
                                    }
                                }}
                                onError={(error) => {
                                    setImageError(error);
                                }}
                            />
                        </div>

                        {/* Actual map */}
                        <div className="min-w-0">
                            <LocationMap
                                latitude={formData.location.latitude}
                                longitude={formData.location.longitude}
                            />

                            {isDetectingLocation && (
                                <p className="mt-2 text-sm text-blue-600">
                                    Detecting your location...
                                </p>
                            )}

                            {locationMessage && (
                                <p className="mt-2 text-sm text-slate-600">
                                    {locationMessage}
                                </p>
                            )}
                        </div>

                    </div>
                </fieldset>

                <p className="mt-2 text-xs text-slate-500">
                    A complaint photo is required. Upload a clear JPG, JPEG, or PNG image.
                </p>

                {/* Location */}
                <fieldset className="min-w-0">
                    <legend className="mb-3 text-sm font-semibold text-slate-700">
                        Complaint Location *
                    </legend>

                    <div className="min-w-0">
                        <LocationPicker
                            value={formData.location}
                            onChange={(location) => {
                                updateField("location", location);
                            }}
                        />
                    </div>

                    {fieldErrors.location && (
                        <p
                            role="alert"
                            className="mt-2 text-sm text-red-600"
                        >
                            {fieldErrors.location}
                        </p>
                    )}
                </fieldset>

                {/* Mock AI suggestions */}
                <div className="min-w-0 space-y-3">
                    <button
                        type="button"
                        onClick={handleGenerateSuggestion}
                        className="flex min-h-11 w-full items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-fit"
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
                    <div className="min-w-0 rounded-2xl border border-slate-200 p-4 sm:p-5">
                        <div className="mb-4 flex items-center gap-2">
                            <Users
                                size={20}
                                className="shrink-0 text-blue-600"
                            />

                            <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                                Similar Community Complaints
                            </h3>
                        </div>

                        {similarComplaints.length === 0 ? (
                            <p className="text-sm leading-6 text-slate-500">
                                No existing complaints in this category yet.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {similarComplaints.slice(0, 3).map((complaint) => (
                                    <div
                                        key={complaint.id}
                                        className="flex min-w-0 flex-col justify-between gap-3 rounded-xl bg-slate-50 p-3 sm:p-4 md:flex-row md:items-center"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <p className="break-all text-sm font-semibold text-slate-800">
                                                {complaint.complaintId}
                                            </p>

                                            <p className="mt-1 break-words text-sm leading-6 text-slate-600">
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
                                            className="min-h-10 w-full shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-auto"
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

                {/* General error */}
                {formError && (
                    <div
                        role="alert"
                        aria-live="assertive"
                        className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4"
                    >
                        <AlertCircle
                            size={18}
                            className="mt-0.5 shrink-0"
                        />

                        <p className="min-w-0 break-words">
                            {formError}
                        </p>
                    </div>
                )}

                {/* Submit */}
                <div className="border-t border-slate-100 pt-5">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        <Send size={18} />

                        {isSubmitting
                            ? "Submitting..."
                            : "Submit Complaint"}
                    </button>

                    <p className="mt-3 text-xs leading-5 text-slate-400">
                        Fields marked with * are required. This demonstration stores data in your browser only.
                    </p>
                </div>
            </form>
        </div>
    );
}

export default Report;
