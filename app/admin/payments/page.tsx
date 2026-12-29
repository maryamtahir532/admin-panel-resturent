"use client";

import { useState } from "react";

const payments = [
  { id: "TXN-1005", order: "#RB1001245", customer: "Ahmed Khan", method: "Cash", amount: 32.5, status: "Pending" },
  { id: "TXN-1004", order: "#RB1001244", customer: "Sara Ahmed", method: "Card", amount: 28.75, status: "Paid" },
  { id: "TXN-1003", order: "#RB1001243", customer: "John Smith", method: "Card", amount: 45.2, status: "Paid" },
  { id: "TXN-1002", order: "#RB1001242", customer: "Fatima Ali", method: "Cash", amount: 21.99, status: "Paid" },
  { id: "TXN-1001", order: "#RB1001241", customer: "Ali Raza", method: "Card", amount: 39.4, status: "Refunded" },
];

const colors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Refunded: "bg-gray-100 text-gray-600",
};

export default function PaymentsPage() {
  const [filter, setFilter] = useState("All");
  const visible = payments.filter((p) => filter === "All" || p.status === filter);
  const sum = (status: string) =>
    payments.filter((p) => p.status === status).reduce((total, p) => total + p.amount, 0).toFixed(2);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Payments</h1>
        <p className="text-sm text-gray-500">Track your transactions</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {["Paid", "Pending", "Refunded"].map((s) => (
          <div key={s} className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="text-sm text-gray-500">{s}</p>
            <p className="text-2xl font-bold">${sum(s)}</p>
          </div>
        ))}
      </div>

      <select aria-label="Filter payments" value={filter} onChange={(e) => setFilter(e.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
        {["All", "Paid", "Pending", "Refunded"].map((s) => <option key={s}>{s}</option>)}
      </select>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Transaction", "Order #", "Customer", "Method", "Amount", "Status"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">{p.id}</td>
                <td className="px-4 py-3">{p.order}</td>
                <td className="px-4 py-3">{p.customer}</td>
                <td className="px-4 py-3">{p.method}</td>
                <td className="px-4 py-3">${p.amount.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[p.status]}`}>{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}