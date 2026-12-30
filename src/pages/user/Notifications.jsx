
import { useDispatch, useSelector } from "react-redux";
import {
    Bell,
    CheckCheck,
    Trash2,
    ClipboardList,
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

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    const getIcon = (type) => {
        switch (type) {
            case "success":
                return <CheckCircle2 className="text-green-600" size={21} />;
            case "warning":
                return <AlertTriangle className="text-amber-600" size={21} />;
            default:
                return <Info className="text-blue-600" size={21} />;
        }
    };

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-sm font-semibold text-blue-600">
                        CITIZEN SERVICES
                    </p>

                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Notifications
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Stay updated about your complaints.
                    </p>
                </div>

                {notifications.length > 0 && unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={() => dispatch(markAllNotificationsRead())}
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                    >
                        <CheckCheck size={18} />
                        Mark all as read
                    </button>
                )}
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Total notifications</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                        {notifications.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Unread notifications</p>
                    <p className="mt-2 text-2xl font-bold text-blue-600">
                        {unreadCount}
                    </p>
                </div>
            </div>

            {notifications.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
                    <Bell size={42} className="mx-auto text-slate-300" />

                    <h2 className="mt-4 font-bold text-slate-800">
                        No notifications yet
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Complaint updates will appear here.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {notifications.map((notification) => (
                        <article
                            key={notification.id}
                            className={`flex gap-3 rounded-2xl border p-4 transition sm:p-5 ${notification.isRead
                                    ? "border-slate-200 bg-white"
                                    : "border-blue-200 bg-blue-50/50"
                                }`}
                        >
                            <div className="mt-1 shrink-0 rounded-xl bg-white p-2.5 shadow-sm">
                                {getIcon(notification.type)}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-bold text-slate-800">
                                        {notification.title}
                                    </h3>

                                    {!notification.isRead && (
                                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                                    )}
                                </div>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    {notification.message}
                                </p>

                                <p className="mt-2 text-xs text-slate-400">
                                    {formatDate(notification.createdAt)}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-3">
                                    {!notification.isRead && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                dispatch(markNotificationRead(notification.id))
                                            }
                                            className="text-xs font-semibold text-blue-700 hover:underline"
                                        >
                                            Mark as read
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            dispatch(deleteNotification(notification.id))
                                        }
                                        className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                                    >
                                        <Trash2 size={13} />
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
