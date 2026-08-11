import { fetchCases } from "@/lib/get-cases";
import SponsorTable from "./SponsorTable";

export const dynamic = "force-dynamic";

// MUST HAVE 'export default' HERE:
export default async function SponsorPage() {
  const cases = await fetchCases();

  return (
    <main className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Sponsor a Case
          </h1>
          <p className="mt-2 text-slate-600">
            Select a verified case from the list below to express your interest for full or partial sponsorship.
          </p>
        </div>

        {/* Dynamic Sponsor Table */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
          <SponsorTable initialCases={cases} />
        </div>
      </div>
    </main>
  );
}