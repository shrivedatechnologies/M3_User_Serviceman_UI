
import { Sparkles, CheckCircle2 } from "lucide-react";

function AISuggestion({ suggestion, onApply }) {
    if (!suggestion) return null;

    return (
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                    <Sparkles size={20} />
                </div>

                <div>
                    <h3 className="font-bold text-slate-800">
                        Smart Complaint Suggestions
                    </h3>
                    <p className="text-xs text-slate-500">
                        Demo keyword-based suggestions, not real AI.
                    </p>
                </div>
            </div>

            <p className="mb-4 text-sm leading-6 text-slate-700">
                {suggestion.suggestion}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-3">
                    <p className="text-xs text-slate-500">Suggested category</p>
                    <p className="mt-1 font-semibold text-slate-800">
                        {suggestion.suggestedCategory}
                    </p>
                </div>

                <div className="rounded-xl bg-white p-3">
                    <p className="text-xs text-slate-500">Suggested severity</p>
                    <p className="mt-1 font-semibold text-slate-800">
                        {suggestion.suggestedSeverity}
                    </p>
                </div>
            </div>

            <button
                type="button"
                onClick={onApply}
                className="mt-4 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
                <CheckCircle2 size={17} />
                Apply suggestions
            </button>
        </div>
    );
}

export default AISuggestion;
