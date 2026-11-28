import { InventoryTable } from "@/components/InventoryTable";
import { INVENTORY } from "@/lib/data";

export const metadata = { title: "Inventory · Ops Console demo" };

export default function InventoryPage() {
  const risk = INVENTORY.filter((i) => i.status === "Stockout risk").length;
  const reorder = INVENTORY.filter((i) => i.status === "Reorder").length;
  const over = INVENTORY.filter((i) => i.status === "Overstock").length;
  const transit = INVENTORY.reduce((s, i) => s + i.inTransit, 0);

  const cards = [
    { label: "Stockout risk", value: risk, note: "7 days of cover or less" },
    { label: "To reorder", value: reorder, note: "8 to 21 days of cover" },
    { label: "Overstock", value: over, note: "90 days of cover or more" },
    { label: "Units in transit", value: transit.toLocaleString("en-US"), note: "Shipped, not yet received" },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Inventory</h1>
        <p className="text-sm text-muted">Days of cover per product, sorted by what runs out first</p>
      </header>
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">{c.label}</div>
            <div className="num mt-1 text-2xl font-bold">{c.value}</div>
            <div className="text-xs text-muted">{c.note}</div>
          </div>
        ))}
      </section>
      <InventoryTable items={INVENTORY} />
    </div>
  );
}
