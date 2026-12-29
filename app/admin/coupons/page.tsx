"use client";

import { FormEvent, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

type Coupon = { id: number; code: string; discount: number; active: boolean };

const initial: Coupon[] = [
  { id: 1, code: "WELCOME10", discount: 10, active: true },
  { id: 2, code: "ROYAL20", discount: 20, active: false },
];
const field = "rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm";

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(initial);
  const [loaded, setLoaded] = useState(false);
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-coupons");
      if (saved) setCoupons(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("rb-coupons", JSON.stringify(coupons));
  }, [coupons, loaded]);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    if (coupons.some((c) => c.code === clean)) {
      setError("This code already exists.");
      return;
    }
    setCoupons([...coupons, { id: Date.now(), code: clean, discount: Number(discount), active: true }]);
    setCode("");
    setDiscount("");
    setError("");
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Coupons</h1>
        <p className="text-sm text-gray-500">Manage discount codes</p>
      </div>

      <form onSubmit={add} className="flex flex-wrap gap-2">
        <input required placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} className={field} />
        <input required type="number" min="1" max="100" placeholder="Discount %" value={discount}
          onChange={(e) => setDiscount(e.target.value)} className={`${field} w-32`} />
        <button type="submit" className="rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold">Add Coupon</button>
      </form>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <div className="rounded-xl border border-gray-100 bg-white">
        {coupons.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-3 border-b border-gray-100 p-4 text-sm last:border-0">
            <b className="flex-1">{c.code}</b>
            <span>{c.discount}% off</span>
            <button onClick={() => setCoupons(coupons.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                c.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
              }`}>
              {c.active ? "Active" : "Inactive"}
            </button>
            <button aria-label={`Delete ${c.code}`}
              onClick={() => window.confirm(`Delete ${c.code}?`) && setCoupons(coupons.filter((x) => x.id !== c.id))}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </button>
          </div>
        ))}
        {coupons.length === 0 && <p className="p-4 text-sm text-gray-500">No coupons yet.</p>}
      </div>
    </div>
  );
}
