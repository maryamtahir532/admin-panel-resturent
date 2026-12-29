"use client";

import { FormEvent, useEffect, useState } from "react";

type Schedule = { available: boolean; days: string[]; from: string; to: string };

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const defaultSchedule: Schedule = { available: true, days, from: "10:00", to: "23:00" };
const defaultProducts = [
  { id: 1, name: "Margherita Pizza" },
  { id: 2, name: "Chicken Burger" },
  { id: 3, name: "Pasta Alfredo" },
  { id: 4, name: "Caesar Salad" },
  { id: 5, name: "Chocolate Cake" },
  { id: 6, name: "Fresh Lemonade" },
];
const field = "mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm";

export default function AvailabilityPage() {
  const [products, setProducts] = useState<{ id: number; name: string; image?: string }[]>(defaultProducts);
  const [all, setAll] = useState<Record<number, Schedule>>({});
  const [productId, setProductId] = useState(1);
  const [schedule, setSchedule] = useState<Schedule>(defaultSchedule);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("rb-products") ?? "null");
      const saved: Record<number, Schedule> = JSON.parse(localStorage.getItem("rb-availability") ?? "{}");
      setAll(saved);
      const first = list?.length ? list[0].id : 1;
      if (list?.length) setProducts(list);
      setProductId(first);
      setSchedule(saved[first] ?? defaultSchedule);
    } catch {}
  }, []);

  const change = (value: Partial<Schedule>) => {
    setSchedule({ ...schedule, ...value });
    setMessage("");
  };

  const select = (id: number) => {
    setProductId(id);
    setSchedule(all[id] ?? defaultSchedule);
    setMessage("");
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (schedule.available && schedule.days.length === 0) {
      setMessage("Select at least one day.");
      return;
    }
    if (schedule.from >= schedule.to) {
      setMessage("End time must be after start time.");
      return;
    }
    const next = { ...all, [productId]: schedule };
    setAll(next);
    localStorage.setItem("rb-availability", JSON.stringify(next));
    setMessage("Availability saved.");
  };

  const image = products.find((p) => p.id === productId)?.image;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Product Availability</h1>
        <p className="text-sm text-gray-500">Set availability for your menu items</p>
      </div>

      <form onSubmit={save} className="max-w-xl space-y-4 rounded-xl border border-gray-100 bg-white p-5">
        <label className="block text-sm font-medium">
          Food Item
          <select value={productId} onChange={(e) => select(Number(e.target.value))} className={field}>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>

        {image && <img src={image} alt="" className="h-32 w-32 rounded-lg object-cover" />}

        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={schedule.available} className="h-4 w-4 accent-green-600"
            onChange={(e) => change({ available: e.target.checked })} />
          {schedule.available ? "Available" : "Unavailable"}
        </label>

        <fieldset disabled={!schedule.available} className="space-y-4 disabled:opacity-50">
          <div>
            <p className="text-sm font-medium">Available Days</p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              {days.map((d) => (
                <label key={d} className="flex items-center gap-1">
                  <input type="checkbox" checked={schedule.days.includes(d)} className="accent-blue-600"
                    onChange={(e) =>
                      change({
                        days: e.target.checked ? [...schedule.days, d] : schedule.days.filter((x) => x !== d),
                      })
                    } />
                  {d}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-medium">
              From
              <input type="time" required value={schedule.from} className={field}
                onChange={(e) => change({ from: e.target.value })} />
            </label>
            <label className="text-sm font-medium">
              To
              <input type="time" required value={schedule.to} className={field}
                onChange={(e) => change({ to: e.target.value })} />
            </label>
          </div>
        </fieldset>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => select(productId)} className="rounded-lg border border-gray-200 px-5 py-2 text-sm">
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold">
            Save Availability
          </button>
        </div>
        {message && <p role="status" className="text-sm text-gray-600">{message}</p>}
      </form>
    </div>
  );
}
