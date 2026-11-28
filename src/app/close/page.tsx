import { CloseBoard } from "@/components/CloseBoard";
import { PNL_LINES, REVIEW_THRESHOLD, STATEMENT } from "@/lib/data";

export const metadata = { title: "Monthly close · Ops Console demo" };

export default function ClosePage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Monthly close</h1>
        <p className="text-sm text-muted">
          Every statement line is mapped to a P&amp;L account. Only the uncertain ones wait for a person
        </p>
      </header>
      <CloseBoard lines={STATEMENT} categories={PNL_LINES} threshold={REVIEW_THRESHOLD} />
    </div>
  );
}
