
import { createSlice, nanoid } from "@reduxjs/toolkit";

// ------------------------------------------
// LOCAL STORAGE HELPERS
// ------------------------------------------

const getSavedData = (key, fallback = []) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error(`Unable to load ${key}:`, error);
        return fallback;
    }
};

const saveData = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error(`Unable to save ${key}:`, error);
        return false;
    }
};

const generateComplaintId = () => {
    return `FP-${new Date().getFullYear()}-${Math.floor(
        100000 + Math.random() * 900000
    )}`;
};

// ------------------------------------------
// NOTIFICATION HELPER
// ------------------------------------------

const createNotification = ({
    complaintId,
    title,
    message,
    type = "info",
}) => ({
    id: nanoid(),
    complaintId,
    title,
    message,
    type,
    isRead: false,
    createdAt: new Date().toISOString(),
});

// ------------------------------------------
// INITIAL STATE
// ------------------------------------------

const initialState = {
    complaints: getSavedData("fixproof_complaints"),
    notifications: getSavedData("fixproof_notifications"),
    loading: false,
    error: null,
    successMessage: null,
};

// ------------------------------------------
// REDUX SLICE
// ------------------------------------------

const complaintSlice = createSlice({
    name: "complaints",
    initialState,

    reducers: {
        // --------------------------------------
        // ADD COMPLAINT
        // --------------------------------------

        addComplaint: (state, action) => {
            const complaint = {
                id: nanoid(),
                ...action.payload,
                complaintId:
                    action.payload.complaintId || generateComplaintId(),
                status: "Pending",
                supportCount: 0,
                timeline: [
                    {
                        status: "Pending",
                        message: "Complaint submitted successfully.",
                        date: new Date().toISOString(),
                    },
                ],
                verification: {
                    status: "Not Submitted",
                    comment: "",
                    submittedAt: null,
                },
                feedback: null,
                resolutionProof: null,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            state.complaints.unshift(complaint);

            state.notifications.unshift(
                createNotification({
                    complaintId: complaint.complaintId,
                    title: "Complaint submitted",
                    message: `Your complaint ${complaint.complaintId} has been submitted.`,
                    type: "success",
                })
            );

            state.successMessage = "Complaint submitted successfully.";

            saveData("fixproof_complaints", state.complaints);
            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // SUPPORT COMPLAINT
        // --------------------------------------

        supportComplaint: (state, action) => {
            const complaint = state.complaints.find(
                (item) => item.id === action.payload
            );

            if (!complaint) return;

            complaint.supportCount = (complaint.supportCount || 0) + 1;

            saveData("fixproof_complaints", state.complaints);
        },

        // --------------------------------------
        // UPDATE STATUS
        // DEVELOPMENT / DEMO USE ONLY
        // --------------------------------------

        updateComplaintStatus: (state, action) => {
            const { id, status, message, resolutionProof } =
                action.payload;

            const complaint = state.complaints.find(
                (item) => item.id === id
            );

            if (!complaint) return;

            const previousStatus = complaint.status;

            complaint.status = status;
            complaint.updatedAt = new Date().toISOString();

            if (resolutionProof) {
                complaint.resolutionProof = resolutionProof;
            }

            if (!Array.isArray(complaint.timeline)) {
                complaint.timeline = [];
            }

            complaint.timeline.push({
                status,
                message:
                    message || `Complaint status updated to ${status}.`,
                date: new Date().toISOString(),
            });

            state.notifications.unshift(
                createNotification({
                    complaintId: complaint.complaintId,
                    title: "Complaint status updated",
                    message: `${complaint.complaintId}: ${previousStatus} → ${status}`,
                    type: "info",
                })
            );

            saveData("fixproof_complaints", state.complaints);
            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // VERIFY RESOLUTION
        // --------------------------------------

        verifyResolution: (state, action) => {
            const { id, isResolved, comment } = action.payload;

            const complaint = state.complaints.find(
                (item) => item.id === id
            );

            if (!complaint || complaint.status !== "Resolved") return;

            const now = new Date().toISOString();

            complaint.verification = {
                status: isResolved ? "Verified" : "Not Resolved",
                comment: comment || "",
                submittedAt: now,
            };

            complaint.updatedAt = now;

            if (!Array.isArray(complaint.timeline)) {
                complaint.timeline = [];
            }

            if (isResolved) {
                complaint.timeline.push({
                    status: "Verified",
                    message: "Citizen confirmed that the issue was resolved.",
                    date: now,
                });
            } else {
                complaint.status = "In Progress";

                complaint.timeline.push({
                    status: "In Progress",
                    message:
                        "Citizen reported that the issue is still unresolved. Reopening requested.",
                    date: now,
                });
            }

            state.notifications.unshift(
                createNotification({
                    complaintId: complaint.complaintId,
                    title: isResolved
                        ? "Resolution verified"
                        : "Reopening requested",
                    message: isResolved
                        ? `You verified the resolution of ${complaint.complaintId}.`
                        : `Your reopening request for ${complaint.complaintId} has been recorded.`,
                    type: isResolved ? "success" : "warning",
                })
            );

            saveData("fixproof_complaints", state.complaints);
            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // SUBMIT FEEDBACK
        // --------------------------------------

        submitFeedback: (state, action) => {
            const { id, rating, comment } = action.payload;

            const complaint = state.complaints.find(
                (item) => item.id === id
            );

            if (!complaint || complaint.status !== "Resolved") return;
            if (complaint.feedback) return;

            if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
                return;
            }

            const now = new Date().toISOString();

            complaint.feedback = {
                rating,
                comment: comment || "",
                submittedAt: now,
            };

            complaint.updatedAt = now;

            complaint.timeline.push({
                status: "Feedback Submitted",
                message: `Citizen submitted a ${rating}-star rating.`,
                date: now,
            });

            state.notifications.unshift(
                createNotification({
                    complaintId: complaint.complaintId,
                    title: "Feedback submitted",
                    message: `Thank you for sharing feedback on ${complaint.complaintId}.`,
                    type: "success",
                })
            );

            saveData("fixproof_complaints", state.complaints);
            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // MARK ONE NOTIFICATION AS READ
        // --------------------------------------

        markNotificationRead: (state, action) => {
            const notification = state.notifications.find(
                (item) => item.id === action.payload
            );

            if (!notification) return;

            notification.isRead = true;

            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // MARK ALL NOTIFICATIONS AS READ
        // --------------------------------------

        markAllNotificationsRead: (state) => {
            state.notifications.forEach((notification) => {
                notification.isRead = true;
            });

            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // DELETE NOTIFICATION
        // --------------------------------------

        deleteNotification: (state, action) => {
            state.notifications = state.notifications.filter(
                (item) => item.id !== action.payload
            );

            saveData("fixproof_notifications", state.notifications);
        },

        // --------------------------------------
        // CLEAR MESSAGES
        // --------------------------------------

        clearComplaintMessage: (state) => {
            state.successMessage = null;
            state.error = null;
        },

        // --------------------------------------
        // DEVELOPMENT RESET
        // --------------------------------------

        clearComplaints: (state) => {
            state.complaints = [];
            state.notifications = [];

            saveData("fixproof_complaints", []);
            saveData("fixproof_notifications", []);
        },
    },
});

// ------------------------------------------
// EXPORT ACTIONS
// ------------------------------------------

export const {
    addComplaint,
    supportComplaint,
    updateComplaintStatus,
    verifyResolution,
    submitFeedback,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearComplaintMessage,
    clearComplaints,
} = complaintSlice.actions;

export default complaintSlice.reducer;
