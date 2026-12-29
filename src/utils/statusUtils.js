
export const complaintStatuses = [
    "All",
    "Pending",
    "In Progress",
    "Resolved",
    "Rejected",
];

export const getStatusStyle = (status) => {
    const styles = {
        Pending: "bg-amber-100 text-amber-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Resolved: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-slate-100 text-slate-700";
};

export const getTimeline = (complaint) => {
    if (complaint.timeline?.length) {
        return complaint.timeline;
    }

    // Compatibility for complaints created before Phase 3
    return [
        {
            status: "Pending",
            message: "Complaint submitted successfully.",
            date: complaint.createdAt,
        },
    ];
};
