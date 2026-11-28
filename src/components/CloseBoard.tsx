"use client";

import { useMemo, useState } from "react";
import type { PnlLine, StatementLine } from "@/lib/data";

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function CloseBoard({
  lines,
  categories,
  threshold,
}: {
  lines: StatementLine[];
  categories: readonly PnlLine[];
  threshold: number;
}) {
  const [assigned, setAssigned] = useState<Record<number, PnlLine>>({});
  const [confirmed, setConfirmed] = useState<Record<number, boolean>>({});
  const [onlyReview, setOnlyReview] = useState(false);

  const needsReview = (l: StatementLine) => l.confidence < threshold && !confirmed[l.id];
  const categoryOf = (l: StatementLine) => assigned[l.id] ?? l.suggested;

  const auto = lines.filter((l) => l.confidence >= threshold).length;
  const pending = lines.filter(needsReview).length;

  const totals = useMemo(() => {
    const map = new Map<PnlLine, number>();
    for (const l of lines) {
      const cat = assigned[l.id] ?? l.suggested;
      map.set(cat, (map.get(cat) ?? 0) + l.amount);
    }
    return categories.map((c) => ({ category: c, total: map.get(c) ?? 0 })).filter((t) => t.total !== 0);
  }, [lines, assigned, categories]);

  const visible = onlyReview ? lines.filter(needsReview) : lines;

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="card p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Statement lines</div>
          <div className="num mt-1 text-2xl font-bold">{lines.length}</div>
          <div className="text-xs text-muted">Bank, card and payment provider</div>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Classified automatically</div>
          <div className="num mt-1 text-2xl font-bold">{Math.round((auto / lines.length) * 100)}%</div>
          <div className="text-xs text-muted">{auto} of {lines.length} lines</div>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Waiting for a human</div>
          <div className={`num mt-1 text-2xl font-bold ${pending ? "text-amber-700" : "text-emerald-700"}`}>{pending}</div>
          <div className="text-xs text-muted">{pending ? "Low-confidence lines" : "Month is ready to close"}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Net movement</div>
          <div className="num mt-1 text-2xl font-bold">{usd(lines.reduce((s, l) => s + l.amount, 0))}</div>
          <div className="text-xs text-muted">October 2026</div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <div className="card min-w-0 p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-semibold">Statement lines</h2>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
              <input type="checkbox" checked={onlyReview} onChange={(e) => setOnlyReview(e.target.checked)} className="accent-[#0f6b62]" />
              Only lines that need review
            </label>
          </div>
          <div className="max-h-[560px] overflow-auto">
            <table className="num w-full min-w-[640px] text-sm">
              <thead className="sticky top-0 bg-white">
                <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                  <th className="py-2 font-semibold">Date</th>
                  <th className="py-2 font-semibold">Source</th>
                  <th className="py-2 font-semibold">Description</th>
                  <th className="py-2 text-right font-semibold">Amount</th>
                  <th className="py-2 pl-4 font-semibold">P&amp;L line</th>
                  <th className="py-2 font-semibold" />
                </tr>
              </thead>
              <tbody>
                {visible.map((l) => {
                  const review = needsReview(l);
                  return (
                    <tr key={l.id} className={`border-b border-line/70 ${review ? "bg-amber-50" : ""}`}>
                      <td className="whitespace-nowrap py-2 pr-3 text-muted">{l.date}</td>
                      <td className="whitespace-nowrap py-2 pr-3 text-muted">{l.source}</td>
                      <td className="py-2 font-mono text-xs">{l.description}</td>
                      <td className={`py-2 text-right ${l.amount < 0 ? "" : "text-emerald-700"}`}>{usd(l.amount)}</td>
                      <td className="py-2 pl-4">
                        {l.confidence < threshold ? (
                          <select
                            value={categoryOf(l)}
                            onChange={(e) => setAssigned((a) => ({ ...a, [l.id]: e.target.value as PnlLine }))}
                            className="rounded-md border border-line bg-white px-2 py-1 text-sm"
                          >
                            {categories.map((c) => (
                              <option key={c}>{c}</option>
                            ))}
                          </select>
                        ) : (
                          categoryOf(l)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {l.confidence >= threshold ? (
                          <span className="text-xs text-muted">auto · {Math.round(l.confidence * 100)}%</span>
                        ) : confirmed[l.id] ? (
                          <span className="text-xs font-semibold text-emerald-700">confirmed</span>
                        ) : (
                          <button
                            onClick={() => setConfirmed((c) => ({ ...c, [l.id]: true }))}
                            className="rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-white"
                          >
                            Confirm
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted">Nothing left to review.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card h-fit p-5">
          <h2 className="font-semibold">Totals by P&amp;L line</h2>
          <p className="mb-3 text-xs text-muted">Updates as you reclassify</p>
          <ul className="num space-y-1.5 text-sm">
            {totals.map((t) => (
              <li key={t.category} className="flex justify-between gap-3">
                <span className="text-muted">{t.category}</span>
                <span className={`font-semibold ${t.total < 0 ? "" : "text-emerald-700"}`}>{usd(t.total)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
