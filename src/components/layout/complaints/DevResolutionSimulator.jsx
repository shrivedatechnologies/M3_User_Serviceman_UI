
import { useState } from "react";
import { useDispatch } from "react-redux";
import { FlaskConical } from "lucide-react";

import { updateComplaintStatus } from "../../../store/complaintSlice";
import { compressImage } from "../../../utils/imageUtils";

function DevResolutionSimulator({ complaint }) {
    const dispatch = useDispatch();

    const [description, setDescription] = useState(
        "The reported issue has been inspected and the necessary repair work has been completed."
    );

    const [image, setImage] = useState("");
    const [error, setError] = useState("");

    // Never render this testing tool in production.
    if (!import.meta.env.DEV) return null;

    const handleImage = async (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        try {
            setError("");
            const compressed = await compressImage(file);
            setImage(compressed);
        } catch (err) {
            setError(err.message);
        }

        event.target.value = "";
    };

    const simulateResolution = () => {
        if (!description.trim()) {
            setError("Please enter resolution details.");
            return;
        }

        dispatch(
            updateComplaintStatus({
                id: complaint.id,
                status: "Resolved",
                message: "Demo service workflow submitted resolution evidence.",
                resolutionProof: {
                    description: description.trim(),
                    image,
                    resolvedAt: new Date().toISOString(),
                },
            })
        );

        setError("");
    };

    return (
        <section className="rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-5">
            <div className="flex items-center gap-2">
                <FlaskConical size={20} className="text-amber-700" />

                <h3 className="font-bold text-amber-900">
                    Development Testing Tool
                </h3>
            </div>

            <p className="mt-2 text-xs leading-5 text-amber-800">
                Demo only. Simulates an authorized service workflow.
                This is not an actual complaint status update.
            </p>

            <label className="mt-4 block text-sm font-semibold text-slate-700">
                Resolution details
            </label>

            <textarea
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            />

            <label className="mt-4 block text-sm font-semibold text-slate-700">
                Resolution photo (optional)
            </label>

            <input
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleImage}
                className="mt-2 block w-full text-sm text-slate-600"
            />

            {image && (
                <img
                    src={image}
                    alt="Demo resolution evidence"
                    className="mt-3 max-h-48 rounded-xl object-cover"
                />
            )}

            {error && (
                <p className="mt-3 text-sm text-red-600">{error}</p>
            )}

            <button
                type="button"
                onClick={simulateResolution}
                disabled={complaint.status === "Resolved"}
                className="mt-4 rounded-xl bg-amber-700 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {complaint.status === "Resolved"
                    ? "Already simulated as resolved"
                    : "Simulate resolution"}
            </button>
        </section>
    );
}

export default DevResolutionSimulator;
