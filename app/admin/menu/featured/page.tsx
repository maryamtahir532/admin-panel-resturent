"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number; name: string; price: number; image?: string; featured?: boolean; popular?: boolean;
};

export default function FeaturedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setProducts(JSON.parse(localStorage.getItem("rb-products") ?? "[]"));
    } catch {}
    setLoaded(true);
  }, []);

  const toggle = (id: number, key: "featured" | "popular") => {
    const next = products.map((p) => (p.id === id ? { ...p, [key]: !p[key] } : p));
    setProducts(next);
    localStorage.setItem("rb-products", JSON.stringify(next));
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Featured &amp; Popular Items</h1>
        <p className="text-sm text-gray-500">Highlight special items</p>
      </div>

      {loaded && products.length === 0 && (
        <p className="text-sm text-gray-500">
          No items yet. Open <Link href="/admin/menu" className="underline">Products</Link> first.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="relative">
              {p.image ? (
                <img src={p.image} alt={p.name} className="h-40 w-full object-cover" />
              ) : (
                <div className="flex h-40 items-center justify-center bg-[#121212] text-4xl font-bold text-[#F2B832]">
                  {p.name[0]}
                </div>
              )}
              <div className="absolute right-2 top-2 flex gap-1 text-xs font-bold">
                {p.featured && <span className="rounded-lg bg-[#F2B832] px-2 py-1">★ Featured</span>}
                {p.popular && <span className="rounded-lg bg-[#F2B832] px-2 py-1">🔥 Popular</span>}
              </div>
            </div>
            <div className="space-y-2 p-3 text-sm">
              <p className="font-semibold">{p.name}</p>
              <p className="font-bold">${p.price.toFixed(2)}</p>
              {(["featured", "popular"] as const).map((key) => (
                <label key={key} className="flex justify-between">
                  {key === "featured" ? "Featured" : "Popular"}
                  <input type="checkbox" checked={!!p[key]} onChange={() => toggle(p.id, key)}
                    className="h-4 w-4 accent-green-600" />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
