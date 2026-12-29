"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";

type Size = { id: number; name: string; price: string };
type Product = { id: number; name: string; image?: string };

const defaultSizes: Size[] = [
  { id: 1, name: "Small", price: "10.99" },
  { id: 2, name: "Medium", price: "12.99" },
  { id: 3, name: "Large", price: "14.99" },
];
const field = "rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#F2B832]";

export default function FoodDetailsPage() {
  const [products, setProducts] = useState<Product[]>([{ id: 1, name: "Margherita Pizza" }]);
  const [productId, setProductId] = useState(1);
  const [all, setAll] = useState<Record<number, Size[]>>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("rb-products") ?? "null");
      if (list?.length) {
        setProducts(list);
        setProductId(list[0].id);
      }
      setAll(JSON.parse(localStorage.getItem("rb-sizes") ?? "{}"));
    } catch {}
  }, []);

  const sizes = all[productId] ?? defaultSizes;
  const image = products.find((p) => p.id === productId)?.image;

  const update = (next: Size[]) => {
    setAll({ ...all, [productId]: next });
    setMessage("");
  };

  const save = () => {
    if (sizes.some((s) => !s.name.trim() || !(Number(s.price) > 0))) {
      setMessage("Every size needs a name and a price above 0.");
      return;
    }
    localStorage.setItem("rb-sizes", JSON.stringify(all));
    setMessage("Sizes saved.");
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Food Details</h1>
        <p className="text-sm text-gray-500">Manage sizes, variations and add-ons</p>
      </div>

      <select aria-label="Food item" value={productId} className={field}
        onChange={(e) => { setProductId(Number(e.target.value)); setMessage(""); }}>
        {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <div className="flex flex-wrap items-start gap-4 rounded-xl border border-gray-100 bg-white p-4">
        {image && <img src={image} alt="" className="h-40 w-40 rounded-lg object-cover" />}
        <div className="min-w-64 flex-1 space-y-2">
          <h2 className="font-bold">Select Sizes &amp; Prices</h2>
          {sizes.map((s) => (
            <div key={s.id} className="flex items-center gap-2">
              <input aria-label="Size name" placeholder="Size" value={s.name} className={`${field} w-full`}
                onChange={(e) => update(sizes.map((x) => (x.id === s.id ? { ...x, name: e.target.value } : x)))} />
              <input aria-label="Price" type="number" min="0.01" step="0.01" placeholder="Price" value={s.price}
                className={`${field} w-28`}
                onChange={(e) => update(sizes.map((x) => (x.id === s.id ? { ...x, price: e.target.value } : x)))} />
              <button aria-label={`Delete ${s.name}`} onClick={() => update(sizes.filter((x) => x.id !== s.id))}>
                <Trash2 className="h-4 w-4 text-red-500" />
              </button>
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <button onClick={() => update([...sizes, { id: Date.now(), name: "", price: "" }])}
              className="flex items-center gap-1 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium">
              <Plus className="h-4 w-4" /> Add Size
            </button>
            <button onClick={save} className="rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold">
              Save
            </button>
          </div>
          {message && <p role="status" className="text-sm text-gray-600">{message}</p>}
        </div>
      </div>

      {[
        ["Add-ons & Toppings", "/admin/menu/addons"],
        ["Availability Schedule", "/admin/menu/availability"],
      ].map(([label, href]) => (
        <Link key={href} href={href} className="flex justify-between rounded-xl border border-gray-100 bg-white p-4 text-sm font-semibold">
          {label} <span>→</span>
        </Link>
      ))}
    </div>
  );
}
