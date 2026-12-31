
import { useDispatch, useSelector } from "react-redux";
import {
    Bell,
    CheckCheck,
    Trash2,
    Info,
    AlertTriangle,
    CheckCircle2,
} from "lucide-react";

import {
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
} from "../../store/complaintSlice";

function Notifications() {
    const dispatch = useDispatch();

    const notifications = useSelector(
        (state) => state.complaints.notifications
    );

    const unreadCount = notifications.filter(
        (item) => !item.isRead
    ).length;

    // Format notification date safely
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    // Notification type icon
    const getIcon = (type) => {
        switch (type) {
            case "success":
                return (
                    <CheckCircle2
                        className="text-green-600"
                        size={21}
                    />
                );

            case "warning":
                return (
                    <AlertTriangle
                        className="text-amber-600"
                        size={21}
                    />
                );

            default:
                return (
                    <Info
                        className="text-blue-600"
                        size={21}
                    />
                );
        }
    };

    return (
        <div className="mx-auto w-full max-w-5xl space-y-5 sm:space-y-6">

            {/* Page heading */}
            <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                    <p className="mb-2 text-xs font-semibold tracking-wider text-blue-600 sm:text-sm">
                        CITIZEN SERVICES
                    </p>

                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Notifications
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Stay updated about your complaints.
                    </p>
                </div>

                {/* Mark all as read */}
                {notifications.length > 0 && unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={() =>
                            dispatch(markAllNotificationsRead())
                        }
                        className="flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-fit"
                    >
                        <CheckCheck size={18} />
                        Mark all as read
                    </button>
                )}
            </div>

            {/* Notification summary */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">

                <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                        Total notifications
                    </p>

                    <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
                        {notifications.length}
                    </p>
                </div>

                <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                        Unread notifications
                    </p>

                    <p className="mt-2 text-2xl font-bold tabular-nums text-blue-600 sm:text-3xl">
                        {unreadCount}
                    </p>
                </div>
            </div>

            {/* Empty state */}
            {notifications.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-14 text-center sm:px-6">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-50">
                        <Bell
                            size={32}
                            className="text-slate-300"
                        />
                    </div>

                    <h2 className="mt-4 font-bold text-slate-800">
                        No notifications yet
                    </h2>

                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                        Complaint updates will appear here.
                    </p>
                </div>
            ) : (

                /* Notification list */
                <div className="space-y-3">

                    {notifications.map((notification) => (
                        <article
                            key={notification.id}
                            className={`flex min-w-0 gap-3 rounded-2xl border p-3 transition sm:gap-4 sm:p-5 ${notification.isRead
                                    ? "border-slate-200 bg-white"
                                    : "border-blue-200 bg-blue-50/50"
                                }`}
                        >

                            {/* Notification icon */}
                            <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm sm:h-11 sm:w-11">
                                {getIcon(notification.type)}
                            </div>

                            {/* Notification content */}
                            <div className="min-w-0 flex-1">

                                {/* Title and unread indicator */}
                                <div className="flex min-w-0 flex-wrap items-center gap-2">
                                    <h3 className="break-words text-sm font-bold text-slate-800 sm:text-base">
                                        {notification.title}
                                    </h3>

                                    {!notification.isRead && (
                                        <span
                                            className="h-2 w-2 shrink-0 rounded-full bg-blue-600"
                                            aria-label="Unread notification"
                                            title="Unread"
                                        />
                                    )}
                                </div>

                                {/* Message */}
                                <p className="mt-1 break-words text-sm leading-6 text-slate-600">
                                    {notification.message}
                                </p>

                                {/* Date */}
                                <p className="mt-2 text-xs text-slate-400">
                                    {formatDate(notification.createdAt)}
                                </p>

                                {/* Actions */}
                                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">

                                    {!notification.isRead && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                dispatch(
                                                    markNotificationRead(
                                                        notification.id
                                                    )
                                                )
                                            }
                                            className="min-h-8 text-xs font-semibold text-blue-700 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                        >
                                            Mark as read
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            dispatch(
                                                deleteNotification(
                                                    notification.id
                                                )
                                            )
                                        }
                                        aria-label={`Delete notification: ${notification.title}`}
                                        className="flex min-h-8 items-center gap-1 text-xs font-semibold text-red-600 transition hover:text-red-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                                    >
                                        <Trash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Notifications;
