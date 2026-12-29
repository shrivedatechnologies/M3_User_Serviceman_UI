
import { createSlice, nanoid } from "@reduxjs/toolkit";

// Load saved complaints from localStorage
const getSavedComplaints = () => {
    try {
        const saved = localStorage.getItem("fixproof_complaints");
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Failed to load complaints:", error);
        return [];
    }
};

// Save complaints to localStorage
const saveComplaints = (complaints) => {
    try {
        localStorage.setItem(
            "fixproof_complaints",
            JSON.stringify(complaints)
        );
    } catch (error) {
        console.error("Failed to save complaints:", error);
    }
};

// Generate complaint ID
const generateComplaintId = () => {
    const year = new Date().getFullYear();
    const randomNumber = Math.floor(100000 + Math.random() * 900000);

    return `FP-${year}-${randomNumber}`;
};

const initialState = {
    complaints: getSavedComplaints(),
    loading: false,
    error: null,
    successMessage: null,
};

const complaintSlice = createSlice({
    name: "complaints",
    initialState,

    reducers: {
        // Add a new complaint

        addComplaint: (state, action) => {
            const complaint = {
                id: nanoid(),
                ...action.payload,
                status: "Pending",
                supportCount: 0,
                timeline: createInitialTimeline(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            state.complaints.unshift(complaint);
            state.successMessage = "Complaint submitted successfully!";

            saveComplaints(state.complaints);
        },


        updateComplaintStatus: (state, action) => {
            const { id, status, message } = action.payload;

            const complaint = state.complaints.find(
                (item) => item.id === id
            );

            if (!complaint) return;

            complaint.status = status;
            complaint.updatedAt = new Date().toISOString();

            if (!Array.isArray(complaint.timeline)) {
                complaint.timeline = [];
            }

            complaint.timeline.push({
                status,
                message: message || `Complaint status updated to ${status}.`,
                date: new Date().toISOString(),
            });

            saveComplaints(state.complaints);
        },


        // Support an existing complaint
        supportComplaint: (state, action) => {
            const complaint = state.complaints.find(
                (item) => item.id === action.payload
            );

            if (complaint) {
                complaint.supportCount += 1;
                saveComplaints(state.complaints);
            }
        },

        // Clear success message
        clearComplaintMessage: (state) => {
            state.successMessage = null;
            state.error = null;
        },

        // Clear all complaints (useful for development testing)
        clearComplaints: (state) => {
            state.complaints = [];
            saveComplaints([]);
        },
    },
});

export const {
    addComplaint,
    supportComplaint,
    clearComplaintMessage,
    clearComplaints,
    updateComplaintStatus,
} = complaintSlice.actions;

export default complaintSlice.reducer;
