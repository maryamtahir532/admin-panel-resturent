"use client";

import { useState } from "react";
import Link from "next/link";
import { Crown, DollarSign, Hourglass, ShoppingCart, Users } from "lucide-react";

const ranges = {
  "Last 7 Days": {
    stats: ["610", "$5,940", "312", "38"],
    change: [6, 8, 4, 2],
    current: [500, 820, 700, 1100, 845, 1250, 1150],
    previous: [350, 520, 430, 700, 600, 900, 760],
  },
  "Last 30 Days": {
    stats: ["2,540", "$24,780", "1,280", "142"],
    change: [12, 15, 10, 5],
    current: [450, 870, 760, 1120, 840, 1240, 1200],
    previous: [300, 580, 420, 740, 560, 920, 730],
  },
};
type Range = keyof typeof ranges;

const cards = [
  { label: "Total Orders", icon: ShoppingCart, color: "bg-green-100 text-green-600" },
  { label: "Total Sales", icon: DollarSign, color: "bg-blue-100 text-blue-600" },
  { label: "New Customers", icon: Users, color: "bg-amber-100 text-amber-600" },
  { label: "Pending Orders", icon: Hourglass, color: "bg-red-100 text-red-600" },
];

const orders = [
  { id: "#RB1001245", time: "2 min ago", total: "$32.50", status: "Pending", color: "bg-amber-100 text-amber-700" },
  { id: "#RB1001244", time: "5 min ago", total: "$28.75", status: "Preparing", color: "bg-blue-100 text-blue-700" },
  { id: "#RB1001243", time: "8 min ago", total: "$45.20", status: "Delivered", color: "bg-green-100 text-green-700" },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const x = (i: number) => 45 + i * 80;
const y = (v: number) => 180 - (v / 1500) * 160;
const points = (data: number[]) => data.map((v, i) => `${x(i)},${y(v)}`).join(" ");

const box = "rounded-xl border border-gray-100 bg-white p-4 shadow-sm";

export default function DashboardPage() {
  const [range, setRange] = useState<Range>("Last 30 Days");
  const [day, setDay] = useState(4);
  const [notice, setNotice] = useState("");
  const data = ranges[range];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-500">Overview of your restaurant performance</p>
        </div>
        <select
          aria-label="Date range"
          value={range}
          onChange={(e) => setRange(e.target.value as Range)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"
        >
          {Object.keys(ranges).map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, icon: Icon, color }, i) => (
          <div key={label} className={`${box} flex items-center justify-between`}>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-2xl font-bold">{data.stats[i]}</p>
              <p className="text-xs font-semibold text-green-600">↑ {data.change[i]}%</p>
            </div>
            <span className={`rounded-xl p-3 ${color}`}>
              <Icon className="h-6 w-6" />
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className={`${box} xl:col-span-2`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold">Sales Overview</h2>
            <p className="text-sm">
              {days[day]}: <b>${data.current[day].toLocaleString()}</b>
              <span className="ml-3 text-[#d99a0b]">● This Period</span>
              <span className="ml-3 text-gray-400">● Previous</span>
            </p>
          </div>
          <svg viewBox="0 0 560 210" className="mt-3 w-full">
            {[0, 500, 1000, 1500].map((v) => (
              <g key={v}>
                <line x1="40" x2="540" y1={y(v)} y2={y(v)} stroke="#eee" />
                <text x="0" y={y(v) + 4} fontSize="11" fill="#888">{v}</text>
              </g>
            ))}
            <polyline points={points(data.previous)} fill="none" stroke="#c4c4c4" strokeWidth="2" />
            <polyline points={points(data.current)} fill="none" stroke="#F2B832" strokeWidth="3" />
            {data.current.map((v, i) => (
              <g key={days[i]} onMouseEnter={() => setDay(i)} onClick={() => setDay(i)} className="cursor-pointer">
                <rect x={x(i) - 40} y="0" width="80" height="190" fill="transparent" />
                <circle cx={x(i)} cy={y(v)} r={i === day ? 6 : 4} fill="#F2B832" />
                <text x={x(i)} y="204" fontSize="11" textAnchor="middle" fill="#555">{days[i]}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className={box}>
          <div className="flex justify-between">
            <h2 className="font-bold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-[#d99a0b]">
              View All
            </Link>
          </div>
          {orders.map((o) => (
            <div key={o.id} className="flex justify-between border-b border-gray-100 py-3 last:border-0">
              <div>
                <p className="text-sm font-semibold">{o.id}</p>
                <p className="text-xs text-gray-500">{o.time}</p>
              </div>
              <div className="text-right">
                <p className="text-sm">{o.total}</p>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${o.color}`}>{o.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#121212] p-4 text-white">
        <div className="flex items-center gap-4">
          <Crown className="h-10 w-10 text-[#F2B832]" />
          <div>
            <p className="font-bold">Grow Your Restaurant Business</p>
            <p className="text-xs text-gray-300">
              {notice || "Get more orders with our powerful restaurant platform."}
            </p>
          </div>
        </div>
        <button
          onClick={() => setNotice("Plan upgrade is not available in this demo.")}
          className="rounded-lg bg-[#F2B832] px-5 py-2 text-sm font-semibold text-gray-900"
        >
          Upgrade Plan
        </button>
      </div>
    </div>
  );
}