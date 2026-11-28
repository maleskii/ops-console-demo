import { MarginByChannel, RevenueByChannel } from "@/components/Charts";
import { CHANNELS, OPEX_MONTHLY, PNL, compact, money, monthTotals, pct } from "@/lib/data";

function Delta({ now, before }: { now: number; before: number }) {
  const change = (now - before) / Math.abs(before);
  const up = change >= 0;
  return (
    <span className={`text-xs font-semibold ${up ? "text-emerald-700" : "text-red-700"}`}>
      {up ? "▲" : "▼"} {Math.abs(change * 100).toFixed(1)}% vs last month
    </span>
  );
}

export default function Overview() {
  const current = PNL[PNL.length - 1];
  const previous = PNL[PNL.length - 2];
  const now = monthTotals(current);
  const before = monthTotals(previous);

  const kpis = [
    { label: "Revenue", value: compact(now.revenue), now: now.revenue, before: before.revenue },
    { label: "Gross margin", value: pct(now.gross / now.revenue), now: now.gross / now.revenue, before: before.gross / before.revenue },
    { label: "Contribution", value: compact(now.contribution), now: now.contribution, before: before.contribution },
    { label: "Operating result", value: compact(now.operating), now: now.operating, before: before.operating },
  ];

  const revenueSeries = PNL.map((row) => ({ month: row.month, ...row.revenue }));
  const marginSeries = PNL.map((row) => {
    const out: Record<string, string | number> = { month: row.month };
    for (const c of monthTotals(row).perChannel) out[c.channel] = Number(((c.contribution / c.revenue) * 100).toFixed(1));
    return out;
  });

  const lines: { label: string; key: "revenue" | "cogs" | "gross" | "fees" | "contribution"; strong?: boolean; negative?: boolean }[] = [
    { label: "Revenue", key: "revenue", strong: true },
    { label: "Cost of goods", key: "cogs", negative: true },
    { label: "Gross profit", key: "gross", strong: true },
    { label: "Channel fees", key: "fees", negative: true },
    { label: "Contribution", key: "contribution", strong: true },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="text-sm text-muted">
          October 2026 · one P&amp;L built from the ERP, the online store and payment providers
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="card p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">{k.label}</div>
            <div className="num mt-1 text-2xl font-bold">{k.value}</div>
            <Delta now={k.now} before={k.before} />
          </div>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="font-semibold">Revenue by channel</h2>
          <p className="mb-3 text-xs text-muted">Last 12 months</p>
          <RevenueByChannel data={revenueSeries} channels={CHANNELS} />
        </div>
        <div className="card p-5">
          <h2 className="font-semibold">Contribution margin by channel</h2>
          <p className="mb-3 text-xs text-muted">After cost of goods and channel fees</p>
          <MarginByChannel data={marginSeries} channels={CHANNELS} />
        </div>
      </section>

      <section className="card overflow-x-auto p-5">
        <h2 className="font-semibold">P&amp;L by channel · {current.month}</h2>
        <p className="mb-3 text-xs text-muted">Every number traces back to a source system</p>
        <table className="num w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th className="py-2 font-semibold">Line</th>
              {CHANNELS.map((ch) => (
                <th key={ch} className="py-2 text-right font-semibold">{ch}</th>
              ))}
              <th className="py-2 text-right font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => {
              const total = now.perChannel.reduce((s, c) => s + c[line.key], 0);
              return (
                <tr key={line.key} className={`border-b border-line/70 ${line.strong ? "font-semibold" : "text-muted"}`}>
                  <td className="py-2">{line.label}</td>
                  {now.perChannel.map((c) => (
                    <td key={c.channel} className="py-2 text-right">
                      {line.negative ? `(${money(c[line.key])})` : money(c[line.key])}
                    </td>
                  ))}
                  <td className="py-2 text-right">{line.negative ? `(${money(total)})` : money(total)}</td>
                </tr>
              );
            })}
            <tr className="border-b border-line/70 text-muted">
              <td className="py-2">Contribution margin</td>
              {now.perChannel.map((c) => (
                <td key={c.channel} className="py-2 text-right">{pct(c.contribution / c.revenue)}</td>
              ))}
              <td className="py-2 text-right">{pct(now.contribution / now.revenue)}</td>
            </tr>
            <tr className="text-muted">
              <td className="py-2">Operating expenses</td>
              <td colSpan={CHANNELS.length} />
              <td className="py-2 text-right">({money(OPEX_MONTHLY)})</td>
            </tr>
            <tr className="border-t-2 border-foreground font-bold">
              <td className="py-2">Operating result</td>
              <td colSpan={CHANNELS.length} />
              <td className="py-2 text-right">{money(now.operating)}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
