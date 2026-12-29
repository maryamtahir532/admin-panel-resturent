"use client";

import { FormEvent, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

type Staff = { id: number; name: string; email: string; role: string; status: string };

const initialStaff: Staff[] = [
  { id: 1, name: "Kiran Fatima", email: "kiran@royalbites.com", role: "Owner", status: "Active" },
  { id: 2, name: "Tabish Ahmed", email: "tabish@royalbites.com", role: "Manager", status: "Active" },
  { id: 3, name: "Muzamil Khan", email: "muzamil@royalbites.com", role: "Staff", status: "Active" },
];

const roles = ["Owner", "Manager", "Staff"];
const statuses = ["Active", "Inactive"];
const emptyForm: Staff = { id: 0, name: "", email: "", role: "Staff", status: "Active" };
const field = "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#F2B832]";
const yellow = "rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold text-gray-900";
const overlay = "fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4";

export default function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState<Staff | null>(null);
  const [deleting, setDeleting] = useState<Staff | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-staff");
      if (saved) setStaff(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("rb-staff", JSON.stringify(staff));
  }, [staff, loaded]);

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!form || !form.name.trim()) return;
    const member = { ...form, id: form.id || Date.now(), name: form.name.trim() };
    setStaff(form.id ? staff.map((s) => (s.id === form.id ? member : s)) : [...staff, member]);
    setForm(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Staff Management</h1>
          <p className="text-sm text-gray-500">Manage team members and permissions</p>
        </div>
        <button onClick={() => setForm(emptyForm)} className={`${yellow} flex items-center gap-2`}>
          <Plus className="h-4 w-4" /> Add Staff
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Name", "Email", "Role", "Status", "Action"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3">{s.email}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                    {s.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      s.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-3">
                    <button aria-label={`Edit ${s.name}`} onClick={() => setForm(s)}>
                      <Pencil className="h-4 w-4 text-blue-600" />
                    </button>
                    <button aria-label={`Delete ${s.name}`} onClick={() => setDeleting(s)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {staff.length === 0 && <p className="p-4 text-sm text-gray-500">No staff members yet.</p>}
      </div>

      {form && (
        <div className={overlay}>
          <form onSubmit={save} className="w-full max-w-sm space-y-3 rounded-xl bg-white p-5">
            <h2 className="text-lg font-bold">{form.id ? "Edit Staff" : "Add Staff"}</h2>
            <input required placeholder="Full name" value={form.name} className={field}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required type="email" placeholder="Email" value={form.email} className={field}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <select aria-label="Role" value={form.role} className={field}
              onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <select aria-label="Status" value={form.status} className={field}
              onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setForm(null)} className="px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className={yellow}>Save</button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className={overlay}>
          <div className="w-full max-w-sm rounded-xl bg-white p-5">
            <p className="font-semibold">Delete {deleting.name}?</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setDeleting(null)} className="px-4 py-2 text-sm">Cancel</button>
              <button
                onClick={() => {
                  setStaff(staff.filter((s) => s.id !== deleting.id));
                  setDeleting(null);
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}