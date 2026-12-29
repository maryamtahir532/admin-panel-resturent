"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

const statuses = ["Pending", "Preparing", "Out for Delivery", "Delivered"];
const colors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Preparing: "bg-blue-100 text-blue-700",
  "Out for Delivery": "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
};

const initialOrders = [
  { id: "#RB1001245", customer: "Ahmed Khan", total: 32.5, status: "Pending", mins: 2 },
  { id: "#RB1001244", customer: "Sara Ahmed", total: 28.75, status: "Preparing", mins: 5 },
  { id: "#RB1001243", customer: "John Smith", total: 45.2, status: "Out for Delivery", mins: 8 },
  { id: "#RB1001242", customer: "Fatima Ali", total: 21.99, status: "Delivered", mins: 12 },
  { id: "#RB1001241", customer: "Ali Raza", total: 39.4, status: "Delivered", mins: 15 },
];
type Order = (typeof initialOrders)[number];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [viewId, setViewId] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-orders");
      if (saved) setOrders(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("rb-orders", JSON.stringify(orders));
  }, [orders, loaded]);

  const q = query.trim().toLowerCase();
  const visible = orders
    .filter((o) => tab === "All" || o.status === tab)
    .filter((o) => `${o.id} ${o.customer}`.toLowerCase().includes(q))
    .sort((a, b) => (sort === "newest" ? a.mins - b.mins : b.total - a.total));

  const selected = orders.find((o) => o.id === viewId);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-sm text-gray-500">Manage customer orders</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...statuses].map((s) => (
          <button
            key={s}
            onClick={() => setTab(s)}
            className={`rounded-lg border px-4 py-1.5 text-sm font-medium ${
              tab === s ? "border-[#F2B832] bg-[#F2B832]" : "border-gray-200 bg-white"
            }`}
          >
            {s} ({orders.filter((o) => s === "All" || o.status === s).length})
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <label className="flex min-w-60 flex-1 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3">
          <Search className="h-4 w-4 text-gray-500" />
          <input
            aria-label="Search orders"
            placeholder="Search by Order ID or Customer..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full py-2 text-sm outline-none"
          />
        </label>
        <select
          aria-label="Sort orders"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"
        >
          <option value="newest">Newest first</option>
          <option value="total">Highest total</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Order #", "Customer", "Total", "Status", "Date", "Action"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((o) => (
              <tr key={o.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">{o.id}</td>
                <td className="px-4 py-3">{o.customer}</td>
                <td className="px-4 py-3">${o.total.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[o.status]}`}>
                    {o.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{o.mins} min ago</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setViewId(o.id)}
                    className="rounded-lg border border-blue-200 px-4 py-1 font-medium text-blue-600"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p className="p-4 text-sm text-gray-500">No orders found.</p>}
      </div>

      {selected && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm space-y-2 rounded-xl bg-white p-5 text-sm">
            <h2 className="text-lg font-bold">Order {selected.id}</h2>
            <p>Customer: <b>{selected.customer}</b></p>
            <p>Total: <b>${selected.total.toFixed(2)}</b></p>
            <label className="block">
              Status
              <select
                value={selected.status}
                onChange={(e) =>
                  setOrders(orders.map((o) => (o.id === selected.id ? { ...o, status: e.target.value } : o)))
                }
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2"
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <div className="flex justify-end pt-2">
              <button onClick={() => setViewId("")} className="rounded-lg bg-[#F2B832] px-4 py-2 font-semibold">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}