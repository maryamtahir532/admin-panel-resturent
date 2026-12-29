"use client";

import { useState } from "react";

const data = {
  "7D": {
    stats: ["$5,940", "610", "$9.74", "3.4%"], change: [8, 6, 2, 0.2],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    sales: [500, 820, 700, 1100, 845, 1025, 950],
  },
  "30D": {
    stats: ["$24,780", "2,540", "$9.74", "3.8%"], change: [15, 12, 8, 0.5],
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    sales: [5200, 6100, 5900, 7580],
  },
  "3M": {
    stats: ["$68,400", "7,020", "$9.74", "3.6%"], change: [18, 14, 6, 0.4],
    labels: ["May", "Jun", "Jul"],
    sales: [20100, 22800, 25500],
  },
  "1Y": {
    stats: ["$236,500", "24,280", "$9.74", "3.5%"], change: [24, 20, 5, 0.3],
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    sales: [15000, 17500, 18200, 16900, 19800, 21000, 19500, 20400, 21600, 20800, 22300, 23500],
  },
};
type Range = keyof typeof data;

const statNames = ["Total Sales", "Total Orders", "Avg Order Value", "Conversion Rate"];
const topItems = [
  { name: "Margherita Pizza", share: 28 },
  { name: "Chicken Burger", share: 24 },
  { name: "Caesar Salad", share: 18 },
  { name: "Pasta Alfredo", share: 16 },
  { name: "Chocolate Cake", share: 14 },
];
const box = "rounded-xl border border-gray-100 bg-white p-4 shadow-sm";

export default function ReportsPage() {
  const [range, setRange] = useState<Range>("30D");
  const [showAll, setShowAll] = useState(false);
  const current = data[range];
  const max = Math.max(...current.sales);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Analytics &amp; Reports</h1>
          <p className="text-sm text-gray-500">Detailed insights and reports</p>
        </div>
        <div className="flex gap-2">
          {(Object.keys(data) as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-lg border px-4 py-1.5 text-sm font-medium ${
                range === r ? "border-[#F2B832] bg-[#F2B832]" : "border-gray-200 bg-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statNames.map((name, i) => (
          <div key={name} className={box}>
            <p className="text-sm text-gray-500">{name}</p>
            <p className="text-2xl font-bold">{current.stats[i]}</p>
            <p className="text-xs font-semibold text-green-600">↑ {current.change[i]}%</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className={`${box} xl:col-span-2`}>
          <h2 className="font-bold">Sales Overview</h2>
          <div className="mt-4 flex h-56 items-stretch gap-2">
            {current.sales.map((value, i) => (
              <div key={current.labels[i]} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex w-full flex-1 items-end">
                  <div
                    title={`${current.labels[i]}: $${value.toLocaleString()}`}
                    style={{ height: `${(value / max) * 100}%` }}
                    className="w-full rounded-t bg-[#F2B832] hover:bg-[#d99a0b]"
                  />
                </div>
                <span className="text-[10px] text-gray-500">{current.labels[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={box}>
          <div className="flex justify-between">
            <h2 className="font-bold">Top Selling Items</h2>
            <button onClick={() => setShowAll(!showAll)} className="text-sm font-semibold text-[#d99a0b]">
              {showAll ? "Show Less" : "View All"}
            </button>
          </div>
          {topItems.slice(0, showAll ? topItems.length : 3).map((item) => (
            <div key={item.name} className="mt-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{item.name}</span>
                <b>{item.share}%</b>
              </div>
              <div className="mt-1 h-2 rounded-full bg-gray-100">
                <div style={{ width: `${item.share}%` }} className="h-2 rounded-full bg-[#F2B832]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}