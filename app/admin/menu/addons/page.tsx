"use client";

import { FormEvent, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

type Addon = { id: number; name: string; price: number; active: boolean };
type Form = { id: number; name: string; price: string; active: boolean };

const initial: Addon[] = [
  { id: 1, name: "Extra Cheese", price: 1.5, active: true },
  { id: 2, name: "Mushrooms", price: 1, active: true },
  { id: 3, name: "Olives", price: 1, active: true },
  { id: 4, name: "Pepperoni", price: 1.5, active: true },
  { id: 5, name: "Jalapenos", price: 1, active: true },
];

const field = "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#F2B832]";
const yellow = "rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold text-gray-900";

export default function AddonsPage() {
  const [addons, setAddons] = useState<Addon[]>(initial);
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [form, setForm] = useState<Form | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-addons");
      if (saved) setAddons(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("rb-addons", JSON.stringify(addons));
  }, [addons, loaded]);

  const remove = (ids: number[]) => {
    if (!window.confirm("Delete the selected add-on(s)?")) return;
    setAddons(addons.filter((a) => !ids.includes(a.id)));
    setSelected(selected.filter((id) => !ids.includes(id)));
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!form || !form.name.trim()) return;
    const item = { ...form, id: form.id || Date.now(), name: form.name.trim(), price: Number(form.price) };
    setAddons(form.id ? addons.map((a) => (a.id === form.id ? item : a)) : [...addons, item]);
    setForm(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Add-ons &amp; Toppings</h1>
          <p className="text-sm text-gray-500">Manage extra options for foods</p>
        </div>
        <div className="flex gap-2">
          {selected.length > 0 && (
            <button onClick={() => remove(selected)} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white">
              Delete ({selected.length})
            </button>
          )}
          <button onClick={() => setForm({ id: 0, name: "", price: "", active: true })} className={`${yellow} flex items-center gap-2`}>
            <Plus className="h-4 w-4" /> Add Add-on
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full min-w-[500px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Add-on", "Price", "Status", "Action"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {addons.map((a) => (
              <tr key={a.id} className="border-t border-gray-100">
                <td className="px-4 py-3">
                  <label className="flex items-center gap-3 font-medium">
                    <input type="checkbox" checked={selected.includes(a.id)} className="h-4 w-4 accent-[#F2B832]"
                      onChange={(e) =>
                        setSelected(e.target.checked ? [...selected, a.id] : selected.filter((id) => id !== a.id))
                      } />
                    {a.name}
                  </label>
                </td>
                <td className="px-4 py-3">+${a.price.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <button title="Click to change status"
                    onClick={() => setAddons(addons.map((x) => (x.id === a.id ? { ...x, active: !x.active } : x)))}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      a.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    }`}>
                    {a.active ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-3">
                    <button aria-label={`Edit ${a.name}`} onClick={() => setForm({ ...a, price: String(a.price) })}>
                      <Pencil className="h-4 w-4 text-blue-600" />
                    </button>
                    <button aria-label={`Delete ${a.name}`} onClick={() => remove([a.id])}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {addons.length === 0 && <p className="p-4 text-sm text-gray-500">No add-ons yet.</p>}
      </div>

      {form && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={save} className="w-full max-w-sm space-y-3 rounded-xl bg-white p-5">
            <h2 className="text-lg font-bold">{form.id ? "Edit Add-on" : "Add Add-on"}</h2>
            <input required placeholder="Add-on name" value={form.name} className={field}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required type="number" min="0" step="0.01" placeholder="Price" value={form.price} className={field}
              onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setForm(null)} className="px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className={yellow}>Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
