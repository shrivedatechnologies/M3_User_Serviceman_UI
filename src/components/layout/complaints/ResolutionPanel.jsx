
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
    CheckCircle2,
    AlertTriangle,
    Star,
    ShieldCheck,
} from "lucide-react";

import {
    verifyResolution,
    submitFeedback,
} from "../../../store/complaintSlice";

function ResolutionPanel({ complaint }) {
    const dispatch = useDispatch();

    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(5);
    const [feedbackComment, setFeedbackComment] = useState("");
    const [message, setMessage] = useState("");

    if (!complaint || complaint.status !== "Resolved") {
        return null;
    }

    const verificationStatus =
        complaint.verification?.status || "Not Submitted";

    const feedback = complaint.feedback;
    const proof = complaint.resolutionProof;

    const handleVerification = (isResolved) => {
        dispatch(
            verifyResolution({
                id: complaint.id,
                isResolved,
                comment,
            })
        );

        setMessage(
            isResolved
                ? "Resolution verification submitted."
                : "Reopening request recorded."
        );
    };

    const handleFeedback = (event) => {
        event.preventDefault();

        dispatch(
            submitFeedback({
                id: complaint.id,
                rating,
                comment: feedbackComment.trim(),
            })
        );

        setMessage("Thank you! Your feedback has been submitted.");
    };

    return (
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-700">
                    <ShieldCheck size={23} />
                </div>

                <div>
                    <h2 className="font-bold text-slate-900">
                        Resolution Verification
                    </h2>

                    <p className="text-sm text-slate-500">
                        Review the submitted resolution before confirming.
                    </p>
                </div>
            </div>

            {/* Resolution proof */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-800">
                    Resolution Evidence
                </h3>

                {proof?.description ? (
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        {proof.description}
                    </p>
                ) : (
                    <p className="mt-2 text-sm text-slate-500">
                        No resolution notes were provided.
                    </p>
                )}

                {proof?.image ? (
                    <img
                        src={proof.image}
                        alt="Resolution evidence"
                        className="mt-4 max-h-64 w-full rounded-xl object-cover sm:max-w-md"
                    />
                ) : (
                    <p className="mt-3 text-xs text-amber-700">
                        No resolution photo has been provided.
                    </p>
                )}

                {proof?.resolvedAt && (
                    <p className="mt-3 text-xs text-slate-500">
                        Resolution date:{" "}
                        {new Date(proof.resolvedAt).toLocaleString("en-IN")}
                    </p>
                )}
            </div>

            {/* Verification */}
            {verificationStatus === "Not Submitted" && (
                <div>
                    <h3 className="font-semibold text-slate-800">
                        Is the issue actually resolved?
                    </h3>

                    <textarea
                        rows={3}
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder="Optional: Share your experience or explain the issue..."
                        className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => handleVerification(true)}
                            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                        >
                            <CheckCircle2 size={18} />
                            Yes, issue resolved
                        </button>

                        <button
                            type="button"
                            onClick={() => handleVerification(false)}
                            className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-100"
                        >
                            <AlertTriangle size={18} />
                            No, request reopening
                        </button>
                    </div>
                </div>
            )}

            {verificationStatus === "Verified" && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                    <p className="font-semibold text-green-800">
                        <CheckCircle2 size={17} className="mr-2 inline" />
                        You verified this resolution.
                    </p>

                    {complaint.verification?.comment && (
                        <p className="mt-2 text-sm text-green-700">
                            Your comment: {complaint.verification.comment}
                        </p>
                    )}
                </div>
            )}

            {verificationStatus === "Not Resolved" && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <p className="font-semibold text-amber-800">
                        Reopening request recorded
                    </p>

                    <p className="mt-1 text-sm text-amber-700">
                        Your complaint has returned to In Progress in this demo.
                    </p>
                </div>
            )}

            {/* Feedback */}
            {verificationStatus === "Verified" && (
                <div className="border-t border-slate-200 pt-5">
                    <h3 className="font-bold text-slate-900">
                        Share Your Feedback
                    </h3>

                    {feedback ? (
                        <div className="mt-3 rounded-xl bg-green-50 p-4">
                            <div className="flex items-center gap-1 text-amber-500">
                                {Array.from({ length: feedback.rating }).map((_, index) => (
                                    <Star key={index} size={18} fill="currentColor" />
                                ))}
                            </div>

                            <p className="mt-2 text-sm text-slate-700">
                                {feedback.comment || "No written feedback provided."}
                            </p>

                            <p className="mt-2 text-xs text-green-700">
                                Feedback already submitted.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleFeedback} className="mt-4 space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Rate the resolution
                                </label>

                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((value) => (
                                        <button
                                            key={value}
                                            type="button"
                                            onClick={() => setRating(value)}
                                            aria-label={`Rate ${value} stars`}
                                            className={`transition ${rating >= value
                                                ? "text-amber-500"
                                                : "text-slate-300"
                                                }`}
                                        >
                                            <Star
                                                size={28}
                                                fill={rating >= value ? "currentColor" : "none"}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <textarea
                                rows={3}
                                value={feedbackComment}
                                onChange={(event) =>
                                    setFeedbackComment(event.target.value)
                                }
                                placeholder="Tell us about your experience..."
                                maxLength={500}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <button
                                type="submit"
                                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                Submit Feedback
                            </button>
                        </form>
                    )}
                </div>
            )}

            {message && (
                <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                    {message}
                </p>
            )}
        </section>
    );
}

export default ResolutionPanel;
