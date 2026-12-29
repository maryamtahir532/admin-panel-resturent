"use client";

import { useState } from "react";

const riders = ["Not assigned", "Bilal", "Hamza", "Usman"];
const statuses = ["Waiting", "On the Way", "Delivered"];

const initial = [
  { id: "#RB1001245", customer: "Ahmed Khan", address: "12 Main Street", rider: "Not assigned", status: "Waiting" },
  { id: "#RB1001243", customer: "John Smith", address: "45 Park Avenue", rider: "Bilal", status: "On the Way" },
  { id: "#RB1001242", customer: "Fatima Ali", address: "8 Garden Road", rider: "Hamza", status: "Delivered" },
];
const field = "rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm";

export default function DeliveryPage() {
  const [deliveries, setDeliveries] = useState(initial);

  const update = (id: string, key: "rider" | "status", value: string) =>
    setDeliveries(deliveries.map((d) => (d.id === id ? { ...d, [key]: value } : d)));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Delivery</h1>
        <p className="text-sm text-gray-500">Assign riders and track deliveries</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Order #", "Customer", "Address", "Rider", "Status"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deliveries.map((d) => (
              <tr key={d.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">{d.id}</td>
                <td className="px-4 py-3">{d.customer}</td>
                <td className="px-4 py-3">{d.address}</td>
                <td className="px-4 py-3">
                  <select aria-label="Rider" value={d.rider} className={field}
                    onChange={(e) => update(d.id, "rider", e.target.value)}>
                    {riders.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <select aria-label="Status" value={d.status} className={field}
                    disabled={d.rider === "Not assigned"}
                    onChange={(e) => update(d.id, "status", e.target.value)}>
                    {statuses.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
