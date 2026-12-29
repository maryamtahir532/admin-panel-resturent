"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Crown, Upload } from "lucide-react";

type Field = [key: string, label: string, type: string, initial: string];

const tabs: Record<string, Field[]> = {
  General: [
    ["name", "Restaurant Name", "text", "Royal Bites"],
    ["phone", "Phone Number", "tel", "+92 300 1234567"],
    ["email", "Email Address", "email", "info@royalbites.com"],
    ["address", "Address", "text", "123 Main Street, New York, NY 10001"],
  ],
  "Currency & Tax": [
    ["currency", "Currency", "text", "USD"],
    ["tax", "Tax Rate (%)", "number", "8"],
  ],
  Payment: [
    ["cod", "Cash on Delivery", "checkbox", "true"],
    ["card", "Card Payments", "checkbox", "true"],
  ],
  Delivery: [
    ["fee", "Delivery Fee ($)", "number", "3"],
    ["minOrder", "Minimum Order ($)", "number", "10"],
  ],
  Notifications: [
    ["orderAlerts", "New Order Alerts", "checkbox", "true"],
    ["emailAlerts", "Email Alerts", "checkbox", "false"],
  ],
  SEO: [
    ["metaTitle", "Meta Title", "text", "Royal Bites Restaurant & Lounge"],
    ["metaDescription", "Meta Description", "text", "Order delicious food online."],
  ],
};

const defaults: Record<string, string> = Object.fromEntries(
  Object.values(tabs).flat().map(([key, , , initial]) => [key, initial])
);

export default function SettingsPage() {
  const [tab, setTab] = useState("General");
  const [values, setValues] = useState(defaults);
  const [logo, setLogo] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rb-settings");
      if (saved) setValues({ ...defaults, ...JSON.parse(saved) });
      setLogo(localStorage.getItem("rb-logo") ?? "");
    } catch {}
  }, []);

  const update = (key: string, value: string) => {
    setValues({ ...values, [key]: value });
    setMessage("");
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    localStorage.setItem("rb-settings", JSON.stringify(values));
    setMessage("Changes saved.");
  };

  const changeLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setMessage("Logo must be smaller than 1 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      setLogo(result);
      localStorage.setItem("rb-logo", result);
      setMessage("Logo updated.");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Restaurant Settings</h1>
        <p className="text-sm text-gray-500">Configure your restaurant settings</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.keys(tabs).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg border px-4 py-1.5 text-sm font-medium ${
              tab === t ? "border-[#F2B832] bg-[#F2B832]" : "border-gray-200 bg-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <form onSubmit={save} className="space-y-3 rounded-xl border border-gray-100 bg-white p-4 lg:col-span-2">
          <h2 className="font-bold">{tab === "General" ? "Restaurant Information" : tab}</h2>
          {tabs[tab].map(([key, label, type]) =>
            type === "checkbox" ? (
              <label key={key} className="flex items-center justify-between text-sm">
                {label}
                <input
                  type="checkbox"
                  checked={values[key] === "true"}
                  onChange={(e) => update(key, String(e.target.checked))}
                  className="h-4 w-4 accent-[#F2B832]"
                />
              </label>
            ) : (
              <label key={key} className="block text-sm text-gray-600">
                {label}
                <input
                  type={type}
                  required
                  min={type === "number" ? 0 : undefined}
                  step={type === "number" ? "0.01" : undefined}
                  value={values[key]}
                  onChange={(e) => update(key, e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-gray-900 outline-none focus:border-[#F2B832]"
                />
              </label>
            )
          )}
          <button type="submit" className="rounded-lg bg-[#F2B832] px-4 py-2 text-sm font-semibold">
            Save Changes
          </button>
          {message && <p role="status" className="text-sm text-gray-600">{message}</p>}
        </form>

        <div className="space-y-3 rounded-xl border border-gray-100 bg-white p-4">
          <h2 className="font-bold">Restaurant Logo</h2>
          <div className="flex h-32 flex-col items-center justify-center rounded-lg bg-[#121212] text-white">
            {logo ? (
              <img src={logo} alt="Restaurant logo" className="h-full w-full object-contain p-2" />
            ) : (
              <>
                <Crown className="h-9 w-9 text-[#F2B832]" />
                <p className="font-serif text-xl font-bold">{values.name}</p>
                <p className="text-xs text-[#F2B832]">Restaurant &amp; Lounge</p>
              </>
            )}
          </div>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 py-2 text-sm font-medium">
            <Upload className="h-4 w-4" /> Change Logo
            <input type="file" accept="image/*" onChange={changeLogo} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
}