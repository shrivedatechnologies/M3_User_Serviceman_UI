
import { FilePlus2 } from "lucide-react";

function Report() {
    return (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <FilePlus2 className="text-blue-600 mb-4" size={32} />
            <h1 className="text-2xl font-bold text-[#0b1437]">
                Report a Complaint
            </h1>
            <p className="text-gray-500 mt-2">
                Complaint submission functionality will be implemented in Phase 2.
            </p>
        </div>
    );
}

export default Report;
