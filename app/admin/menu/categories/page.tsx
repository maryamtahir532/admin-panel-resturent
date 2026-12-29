
"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, Pencil, Plus, Search, Trash2, Upload } from "lucide-react";

type Category = {
  id: number;
  name: string;
  description: string;
  image: string;
  items: number;
  featured: boolean;
  active: boolean;
};

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

const categoryImages: Record<string, string> = {
  Pizza: photo("photo-1594007654729-407eedc4be65"),
  Burgers: photo("photo-1670237734838-821685a738b2"),
  Pasta: photo("photo-1612929633738-8fe44f7ec841"),
  Salads: photo("photo-1512621776951-a57141f2eefd"),
  Drinks: photo("photo-1513558161293-cdaf765edfd4"),
  Desserts: photo("photo-1578985545062-69928b1d9587"),
  Specials: photo("photo-1547592180-85f173990554"),
  Seafood: photo("photo-1510130387422-82bed34b37e9"),
};

const make = (
  id: number,
  name: string,
  items: number,
  image = ""
): Category => ({
  id,
  name,
  items,
  image: image || categoryImages[name] || "",
  description: "",
  featured: false,
  active: true,
});

const initial: Category[] = [
  make(1, "Pizza", 12),
  make(2, "Burgers", 10),
  make(3, "Pasta", 8),
  make(4, "Salads", 6),
  make(5, "Drinks", 8),
  make(6, "Desserts", 7),
  make(7, "Specials", 5),
  make(8, "Seafood", 6),
];

const field =
  "mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#F2B832]";

const yellow =
  "flex items-center gap-2 rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold text-gray-900";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initial);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<Category | null>(null);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<Category | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-categories");

      if (saved) {
        setCategories(JSON.parse(saved));
      }
    } catch {
      setCategories(initial);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem("rb-categories", JSON.stringify(categories));
    } catch {}
  }, [categories, loaded]);

  const open = (category: Category) => {
    setError("");
    setForm(category);
  };

  const readImage = (file?: File) => {
    if (!file || !form) return;

    if (!file.type.startsWith("image/") || file.size > 1024 * 1024) {
      setError("Please choose an image smaller than 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () =>
      setForm((f) => f && { ...f, image: String(reader.result) });

    reader.readAsDataURL(file);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();

    if (!form || !form.name.trim()) return;

    const name = form.name.trim();

    const item = {
      ...form,
      id: form.id || Date.now(),
      name,
      image: form.image || categoryImages[name] || "",
    };

    setCategories(
      form.id
        ? categories.map((c) => (c.id === form.id ? item : c))
        : [...categories, item]
    );

    setForm(null);
  };

  if (form) {
    return (
      <form
        onSubmit={save}
        className="mx-auto max-w-md space-y-4 rounded-xl bg-white p-5 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Back"
            onClick={() => setForm(null)}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <h1 className="text-xl font-bold">
            {form.id ? "Edit Category" : "Add New Category"}
          </h1>
        </div>

        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            readImage(e.dataTransfer.files[0]);
          }}
          className="flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-200 p-3 text-sm"
        >
          {form.image && (
            <img
              src={form.image}
              alt="Preview"
              className="h-32 w-full rounded-lg object-cover"
            />
          )}

          <Upload className="h-5 w-5" />

          {form.image
            ? "Change Image"
            : "Upload Category Image (drag & drop or click)"}

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => readImage(e.target.files?.[0])}
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <label className="block text-sm font-medium">
          Category Name *
          <input
            required
            placeholder="e.g. Pizza"
            value={form.name}
            className={field}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        </label>

        <label className="block text-sm font-medium">
          Description
          <textarea
            rows={3}
            placeholder="Optional description..."
            value={form.description}
            className={field}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </label>

        {(["featured", "active"] as const).map((key) => (
          <label key={key} className="flex justify-between text-sm">
            {key === "featured" ? "Featured Category" : "Active Status"}

            <input
              type="checkbox"
              checked={form[key]}
              className="h-4 w-4 accent-green-600"
              onChange={(e) =>
                setForm({ ...form, [key]: e.target.checked })
              }
            />
          </label>
        ))}

        <div className="flex justify-between gap-2">
          <button
            type="button"
            onClick={() => setForm(null)}
            className="rounded-lg border border-gray-200 px-6 py-2 text-sm"
          >
            Cancel
          </button>

          <button type="submit" className={yellow}>
            {form.id ? "Update Category" : "Save Category"}
          </button>
        </div>
      </form>
    );
  }

  const visible = categories.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-4">
      <label className="flex max-w-xs items-center gap-2 rounded-lg border border-gray-200 bg-white px-3">
        <Search className="h-4 w-4 text-gray-500" />

        <input
          aria-label="Search categories"
          placeholder="Search categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full py-2 text-sm outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Food Categories</h1>
          <p className="text-sm text-gray-500">
            Manage your food categories
          </p>
        </div>

        <button
          onClick={() => open(make(0, "", 0))}
          className={yellow}
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {visible.length === 0 && (
        <p className="text-sm text-gray-500">
          No categories found.
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {visible.map((c) => (
          <div
            key={c.id}
            className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
          >
            <div className="h-32 w-full overflow-hidden bg-gray-100">
              <img
                src={c.image || categoryImages[c.name] || "https://placehold.co/600x400/f3f3f3/555555?text=Category"}
                alt={c.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/600x400/f3f3f3/555555?text=Image+Not+Available";
                }}
              />
            </div>

            <div className="flex items-center justify-between p-3">
              <div>
                <p className="font-semibold">{c.name}</p>

                <p className="text-xs text-gray-500">
                  {c.items} Items{c.active ? "" : " · Inactive"}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  aria-label={`Edit ${c.name}`}
                  onClick={() => open(c)}
                >
                  <Pencil className="h-4 w-4 text-blue-600" />
                </button>

                <button
                  aria-label={`Delete ${c.name}`}
                  onClick={() => setDeleting(c)}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {deleting && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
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
                  setCategories(
                    categories.filter((c) => c.id !== deleting.id)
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
