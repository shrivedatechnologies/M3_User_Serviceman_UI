
import { ClipboardList } from "lucide-react";

function Track() {
    return (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <ClipboardList className="text-blue-600 mb-4" size={32} />
            <h1 className="text-2xl font-bold text-[#0b1437]">
                Track Complaints
            </h1>
            <p className="text-gray-500 mt-2">
                Complaint tracking functionality will be implemented in Phase 3.
            </p>
        </div>
    );
}

export default Track;
