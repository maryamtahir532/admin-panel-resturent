"use client";

import { useState } from "react";
import { Bell, CreditCard, ShoppingCart, User, X } from "lucide-react";

const initialNotifications = [
  { id: 1, title: "New order #RB1001245", time: "2 min ago", read: false, icon: ShoppingCart, color: "bg-red-500" },
  { id: 2, title: "Payment received: $32.50", time: "5 min ago", read: false, icon: CreditCard, color: "bg-blue-500" },
  { id: 3, title: "Order #RB1001244 is preparing", time: "10 min ago", read: true, icon: Bell, color: "bg-amber-500" },
  { id: 4, title: "New customer registered", time: "15 min ago", read: true, icon: User, color: "bg-blue-500" },
];

export default function NotificationsPage() {
  const [items, setItems] = useState(initialNotifications);
  const [tab, setTab] = useState("All");
  const [message, setMessage] = useState("");

  const unread = items.filter((n) => !n.read).length;
  const counts: Record<string, number> = { All: items.length, Unread: unread, Read: items.length - unread };
  const visible = items.filter((n) => tab === "All" || n.read === (tab === "Read"));

  const markRead = (id: number) => setItems(items.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const enable = async () => {
    if (!("Notification" in window)) {
      setMessage("This browser does not support notifications.");
      return;
    }
    const permission = await Notification.requestPermission();
    setMessage(permission === "granted" ? "Notifications enabled." : "Permission was not granted.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-gray-500">Manage alerts and notifications</p>
        </div>
        <button
          onClick={() => setItems(items.map((n) => ({ ...n, read: true })))}
          className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium"
        >
          Mark all as read
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Unread", "Read"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg border px-4 py-1.5 text-sm font-medium ${
              tab === t ? "border-[#F2B832] bg-[#F2B832]" : "border-gray-200 bg-white"
            }`}
          >
            {t} ({counts[t]})
          </button>
        ))}
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white lg:col-span-2">
          {visible.map(({ id, title, time, read, icon: Icon, color }) => (
            <div key={id} className="flex items-center gap-3 border-b border-gray-100 p-4 last:border-0">
              <span className={`rounded-full p-2 text-white ${color}`}>
                <Icon className="h-4 w-4" />
              </span>
              <button onClick={() => markRead(id)} className="flex-1 text-left">
                <p className={`text-sm ${read ? "" : "font-bold"}`}>{title}</p>
                <p className="text-xs text-gray-500">{time}</p>
              </button>
              {!read && (
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">New</span>
              )}
              <button aria-label={`Remove ${title}`} onClick={() => setItems(items.filter((n) => n.id !== id))}>
                <X className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          ))}
          {visible.length === 0 && <p className="p-4 text-sm text-gray-500">No notifications here.</p>}
        </div>

        <div className="flex flex-col items-center rounded-xl border border-gray-100 bg-white p-6 text-center">
          <Bell className="h-20 w-20 fill-[#F2B832] text-[#F2B832]" />
          <h2 className="mt-4 font-bold">Stay Updated</h2>
          <p className="mt-1 text-sm text-gray-500">Get instant notifications about your restaurant.</p>
          <button onClick={enable} className="mt-4 rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold">
            Enable Notifications
          </button>
          {message && <p role="status" className="mt-2 text-sm text-gray-600">{message}</p>}
        </div>
      </div>
    </div>
  );
}