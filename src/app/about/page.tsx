export const metadata = { title: "About · Ops Console demo" };

const SCREENS = [
  {
    title: "Overview",
    text: "One P&L by channel. In a real project the numbers come from the ERP, the online store and payment providers, loaded on a schedule into a warehouse and tested on every run.",
  },
  {
    title: "Inventory",
    text: "Days of cover per product, so the team sees what runs out first and what is tying up cash.",
  },
  {
    title: "Customer onboarding",
    text: "A guided review that validates company data against public registries and writes the approved customer into the ERP through its API.",
  },
  {
    title: "Monthly close",
    text: "Bank, card and payment-provider statements classified into P&L accounts, with a short list left for a human.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">About this demo</h1>
        <p className="text-sm text-muted">What you are looking at and how the real versions are built</p>
      </header>

      <section className="card space-y-3 p-5 text-[15px] leading-relaxed">
        <p>
          I build internal tools, dashboards and automations for operations and finance teams. The systems I run in
          production belong to my clients and sit behind a login, so this demo recreates the same patterns with
          invented data for a made-up company.
        </p>
        <p>
          Nothing here is a mock-up image: the filters, the approval flow and the reclassification all work. The only
          simulated part is the call to the ERP.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {SCREENS.map((s) => (
          <div key={s.title} className="card p-5">
            <h2 className="font-semibold">{s.title}</h2>
            <p className="mt-1 text-sm text-muted">{s.text}</p>
          </div>
        ))}
      </section>

      <section className="card p-5">
        <h2 className="font-semibold">Stack</h2>
        <p className="mt-1 text-sm text-muted">
          This demo: Next.js, TypeScript, Tailwind CSS and Recharts, with data generated from a fixed seed.
        </p>
        <p className="mt-1 text-sm text-muted">
          Production versions: Next.js or React on Vercel, Supabase / PostgreSQL with row-level security, dbt for the
          warehouse, Python and TypeScript for loaders and scheduled jobs.
        </p>
      </section>

      <section className="card flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-semibold">Misael K.</h2>
          <p className="text-sm text-muted">São Paulo, UTC-3 · available for projects on Upwork</p>
        </div>
        <a
          href="https://www.upwork.com/freelancers/~01241af07e498f968f"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
        >
          View my Upwork profile
        </a>
      </section>
    </div>
  );
}
