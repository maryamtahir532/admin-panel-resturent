
"use client";

import { FormEvent, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

type Item = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

const categories = ["Pizza", "Burger", "Pasta", "Salad", "Drinks", "Desserts"];

const categoryImages: Record<string, string> = {
  Pizza:
    "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600&q=80",
  Burger:
    "https://images.unsplash.com/photo-1670237734838-821685a738b2?auto=format&fit=crop&w=600&q=80",
  Pasta:
    "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=600&q=80",
  Salad:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  Drinks:
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUT-Dt7lZCviFojTQc8QeJbzT9wa3X48g_--CjR4TT6w&s=10",
  Desserts:
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
};

const initialItems: Item[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 12.99,
    image: categoryImages.Pizza,
  },
  {
    id: 2,
    name: "Chicken Burger",
    category: "Burger",
    price: 14.99,
    image: categoryImages.Burger,
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "Salad",
    price: 11.99,
    image: categoryImages.Salad,
  },
  {
    id: 4,
    name: "Pasta Alfredo",
    category: "Pasta",
    price: 13.99,
    image: categoryImages.Pasta,
  },
  {
    id: 5,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 6.99,
    image: categoryImages.Desserts,
  },
  {
    id: 6,
    name: "Fresh Lemonade",
    category: "Drinks",
    price: 4.99,
    image: categoryImages.Drinks,
  },
];

const emptyForm = {
  id: 0,
  name: "",
  category: "Pizza",
  price: "",
  image: "",
};

const field =
  "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#F2B832]";

const yellow =
  "rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold text-gray-900";

const overlay =
  "fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4";

export default function MenuPage() {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState<typeof emptyForm | null>(null);
  const [deleting, setDeleting] = useState<Item | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-menu-v2");

      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      setItems(initialItems);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("rb-menu-v2", JSON.stringify(items));
    }
  }, [items, loaded]);

  const visible = items.filter(
    (item) => filter === "All" || item.category === filter
  );

  const save = (e: FormEvent) => {
    e.preventDefault();

    if (!form || !form.name.trim()) return;

    const item: Item = {
      ...form,
      id: form.id || Date.now(),
      name: form.name.trim(),
      price: Number(form.price),
      image: form.image.trim() || categoryImages[form.category],
    };

    setItems(
      form.id
        ? items.map((i) => (i.id === form.id ? item : i))
        : [...items, item]
    );

    setForm(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Food Menu</h1>
          <p className="text-sm text-gray-500">
            Manage your delicious menu items
          </p>
        </div>

        <button
          onClick={() => setForm(emptyForm)}
          className={`${yellow} flex items-center gap-2`}
        >
          <Plus className="h-4 w-4" />
          Add New Item
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-lg border px-4 py-1.5 text-sm font-medium ${
              filter === c
                ? "border-[#F2B832] bg-[#F2B832]"
                : "border-gray-200 bg-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-sm text-gray-500">
          No items here yet. Use Add New Item.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
          >
            <div className="h-40 w-full overflow-hidden bg-gray-100">
              <img
                src={item.image || categoryImages[item.category]}
                alt={item.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/600x400/f3f3f3/555555?text=Image+Not+Available";
                }}
              />
            </div>

            <div className="p-3">
              <p className="font-semibold">{item.name}</p>

              <div className="mt-3 flex items-center justify-between">
                <p className="font-bold">${item.price.toFixed(2)}</p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setForm({
                        ...item,
                        price: String(item.price),
                      })
                    }
                    className="text-sm font-medium hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    aria-label={`Delete ${item.name}`}
                    onClick={() => setDeleting(item)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {form && (
        <div className={overlay}>
          <form
            onSubmit={save}
            className="w-full max-w-sm space-y-3 rounded-xl bg-white p-5"
          >
            <h2 className="text-lg font-bold">
              {form.id ? "Edit Item" : "Add New Item"}
            </h2>

            <input
              required
              placeholder="Item name"
              value={form.name}
              className={field}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <select
              aria-label="Category"
              value={form.category}
              className={field}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Price"
              value={form.price}
              className={field}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <input
              type="url"
              placeholder="Image link (optional)"
              value={form.image}
              className={field}
              onChange={(e) =>
                setForm({ ...form, image: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setForm(null)}
                className="px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button type="submit" className={yellow}>
                Save Item
              </button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className={overlay}>
          <div className="w-full max-w-sm rounded-xl bg-white p-5">
            <p className="font-semibold">
              Delete {deleting.name}?
            </p>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setDeleting(null)}
                className="px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setItems(
                    items.filter((i) => i.id !== deleting.id)
                  );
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
