"use client";

import { useMemo, useState } from "react";
import type { Sku } from "@/lib/data";

const STATUS_STYLE: Record<Sku["status"], string> = {
  "Stockout risk": "bg-red-100 text-red-800",
  Reorder: "bg-amber-100 text-amber-800",
  Healthy: "bg-emerald-100 text-emerald-800",
  Overstock: "bg-slate-200 text-slate-700",
};
const FILTERS = ["All", "Stockout risk", "Reorder", "Healthy", "Overstock"] as const;

export function InventoryTable({ items }: { items: Sku[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((i) => (filter === "All" ? true : i.status === filter))
      .filter((i) => (q ? `${i.sku} ${i.name} ${i.category}`.toLowerCase().includes(q) : true))
      .sort((a, b) => a.daysOfCover - b.daysOfCover);
  }, [items, filter, query]);

  return (
    <div className="card p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              filter === f ? "bg-brand text-white" : "bg-brand-soft text-brand hover:bg-brand/15"
            }`}
          >
            {f}
            <span className="ml-1.5 opacity-70">
              {f === "All" ? items.length : items.filter((i) => i.status === f).length}
            </span>
          </button>
        ))}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search SKU, product or category"
          className="ml-auto w-full rounded-lg border border-line bg-white px-3 py-1.5 text-sm outline-none focus:border-brand sm:w-64"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="num w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th className="py-2 font-semibold">SKU</th>
              <th className="py-2 font-semibold">Product</th>
              <th className="py-2 font-semibold">Category</th>
              <th className="py-2 text-right font-semibold">On hand</th>
              <th className="py-2 text-right font-semibold">In transit</th>
              <th className="py-2 text-right font-semibold">Sold / week</th>
              <th className="py-2 text-right font-semibold">Days of cover</th>
              <th className="py-2 pl-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i.sku} className="border-b border-line/70">
                <td className="py-2 font-mono text-xs text-muted">{i.sku}</td>
                <td className="py-2 font-medium">{i.name}</td>
                <td className="py-2 text-muted">{i.category}</td>
                <td className="py-2 text-right">{i.onHand.toLocaleString("en-US")}</td>
                <td className="py-2 text-right text-muted">{i.inTransit ? i.inTransit.toLocaleString("en-US") : "-"}</td>
                <td className="py-2 text-right">{i.weeklySales}</td>
                <td className="py-2 text-right font-semibold">{i.daysOfCover}</td>
                <td className="py-2 pl-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[i.status]}`}>{i.status}</span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-muted">No products match this filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
