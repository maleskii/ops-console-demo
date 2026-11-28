"use client";

import { useState } from "react";
import type { Applicant } from "@/lib/data";

type Decision = { kind: "approved"; customerId: string } | { kind: "returned" };

const DOT = { pass: "bg-emerald-500", warn: "bg-amber-500", fail: "bg-red-500" } as const;
const WORD = { pass: "Passed", warn: "Check", fail: "Blocked" } as const;

export function OnboardingQueue({ applicants }: { applicants: Applicant[] }) {
  const [selected, setSelected] = useState(applicants[0].id);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});

  const current = applicants.find((a) => a.id === selected)!;
  const decision = decisions[current.id];
  const blocked = current.checks.some((c) => c.result === "fail");
  const warnings = current.checks.filter((c) => c.result === "warn").length;

  const badge = (a: Applicant) => {
    const d = decisions[a.id];
    if (d?.kind === "approved") return { text: "In ERP", cls: "bg-emerald-100 text-emerald-800" };
    if (d?.kind === "returned") return { text: "Sent back", cls: "bg-slate-200 text-slate-700" };
    if (a.checks.some((c) => c.result === "fail")) return { text: "Blocked", cls: "bg-red-100 text-red-800" };
    if (a.checks.some((c) => c.result === "warn")) return { text: "Needs review", cls: "bg-amber-100 text-amber-800" };
    return { text: "Ready", cls: "bg-brand-soft text-brand" };
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <div className="card divide-y divide-line/70 overflow-hidden">
        {applicants.map((a) => {
          const b = badge(a);
          return (
            <button
              key={a.id}
              onClick={() => setSelected(a.id)}
              className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                a.id === selected ? "bg-brand-soft" : "hover:bg-background"
              }`}
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{a.company}</div>
                <div className="text-xs text-muted">{a.id} · {a.city}</div>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${b.cls}`}>{b.text}</span>
            </button>
          );
        })}
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold">{current.company}</h2>
            <p className="text-sm text-muted">
              {current.id} · submitted {current.submitted} · sales rep {current.rep}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">Requested credit limit</div>
            <div className="num text-lg font-bold">${current.requestedLimit.toLocaleString("en-US")}</div>
          </div>
        </div>

        <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Automatic checks</h3>
        <ul className="divide-y divide-line/70 rounded-xl border border-line">
          {current.checks.map((c) => (
            <li key={c.label} className="flex items-center gap-3 px-4 py-3">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[c.result]}`} />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold">{c.label}</div>
                <div className="text-sm text-muted">{c.detail}</div>
              </div>
              <span className="text-xs font-semibold text-muted">{WORD[c.result]}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5">
          {decision?.kind === "approved" ? (
            <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <b>Written to the ERP as customer {decision.customerId}.</b> The sales rep was notified. In this demo the ERP
              call is simulated.
            </div>
          ) : decision?.kind === "returned" ? (
            <div className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-800">
              <b>Sent back to {current.rep}</b> with the failed checks listed, so the customer can fix them.
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                disabled={blocked}
                onClick={() =>
                  setDecisions((d) => ({
                    ...d,
                    [current.id]: { kind: "approved", customerId: `C-${40000 + Number(current.id.slice(4))}` },
                  }))
                }
                className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              >
                Approve and write to ERP
              </button>
              <button
                onClick={() => setDecisions((d) => ({ ...d, [current.id]: { kind: "returned" } }))}
                className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold hover:bg-background"
              >
                Send back to sales
              </button>
              <span className="text-sm text-muted">
                {blocked
                  ? "A blocking check failed, so approval is disabled."
                  : warnings
                    ? `${warnings} item${warnings > 1 ? "s" : ""} to look at before approving.`
                    : "All checks passed."}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
