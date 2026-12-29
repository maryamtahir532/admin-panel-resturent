"use client";

import { useState } from "react";
import { Download, Search } from "lucide-react";

const initialCustomers = [
  { id: 1, name: "Ahmed Khan", email: "ahmed@example.com", phone: "+92 300 1234567", orders: 12, active: true },
  { id: 2, name: "Sara Ahmed", email: "sara@example.com", phone: "+92 301 7654321", orders: 8, active: true },
  { id: 3, name: "John Smith", email: "john@example.com", phone: "+1 555 123 4567", orders: 15, active: true },
  { id: 4, name: "Fatima Ali", email: "fatima@example.com", phone: "+92 302 9876543", orders: 7, active: true },
  { id: 5, name: "David Wilson", email: "david@example.com", phone: "+44 7123 456789", orders: 10, active: true },
];

const control = "rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm";

export default function CustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("name");

  const q = query.trim().toLowerCase();
  const visible = customers
    .filter((c) => status === "all" || c.active === (status === "active"))
    .filter((c) => `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(q))
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : b.orders - a.orders));

  const exportCsv = () => {
    const rows = [
      ["Name", "Email", "Phone", "Total Orders", "Status"],
      ...visible.map((c) => [c.name, c.email, c.phone, c.orders, c.active ? "Active" : "Inactive"]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "customers.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Customers</h1>
        <p className="text-sm text-gray-500">Manage your customers</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <label className={`${control} flex min-w-60 flex-1 items-center gap-2`}>
          <Search className="h-4 w-4 text-gray-500" />
          <input
            aria-label="Search customers"
            placeholder="Search customers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full outline-none"
          />
        </label>
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className={control}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <select aria-label="Sort customers" value={sort} onChange={(e) => setSort(e.target.value)} className={control}>
          <option value="name">Sort by name</option>
          <option value="orders">Most orders</option>
        </select>
        <button onClick={exportCsv} className={`${control} flex items-center gap-2 font-medium`}>
          <Download className="h-4 w-4" /> Export
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Customer", "Email", "Phone", "Total Orders", "Status"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((c) => (
              <tr key={c.id} className="border-t border-gray-100">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#121212] font-bold text-[#F2B832]">
                      {c.name[0]}
                    </span>
                    <span className="font-medium">{c.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">{c.email}</td>
                <td className="px-4 py-3">{c.phone}</td>
                <td className="px-4 py-3">{c.orders}</td>
                <td className="px-4 py-3">
                  <button
                    title="Click to change status"
                    onClick={() =>
                      setCustomers(customers.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      c.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {c.active ? "Active" : "Inactive"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p className="p-4 text-sm text-gray-500">No customers found.</p>}
      </div>
    </div>
  );
}