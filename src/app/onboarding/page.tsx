import { OnboardingQueue } from "@/components/OnboardingQueue";
import { APPLICANTS } from "@/lib/data";

export const metadata = { title: "Customer onboarding · Ops Console demo" };

export default function OnboardingPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Customer onboarding</h1>
        <p className="text-sm text-muted">
          New wholesale accounts are checked against public registries, then written into the ERP with one click
        </p>
      </header>
      <OnboardingQueue applicants={APPLICANTS} />
    </div>
  );
}
