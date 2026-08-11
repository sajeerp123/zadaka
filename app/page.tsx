import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      {/* Navigation Header */}
   

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white">
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-teal-200">
              Trusted · Transparent · Community-Led
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Compassion That Creates Lasting Change
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-teal-50 sm:text-xl">
              Hope Forward Foundation connects caring sponsors with verified cases
              and channels every contribution toward measurable impact.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link
                href="/sponsor"
                className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-6 py-3 font-semibold text-slate-900 shadow hover:bg-amber-400 transition"
              >
                Sponsor a Case
              </Link>
              <Link
                href="/general"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
              >
                General Contribution
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg sm:col-span-2 sm:aspect-[16/10] lg:col-span-1 lg:aspect-[4/5]">
            <Image
  src="https://lh3.googleusercontent.com/d/1Vlg3O6OmOGm3IvLhvbJqsYEPKzcfutz0"
  alt="Description of image"
  fill
  className="object-cover"
/>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
            <Image
  src="https://lh3.googleusercontent.com/d/1Vlg3O6OmOGm3IvLhvbJqsYEPKzcfutz0"
  alt="Description of image"
  fill
  className="object-cover"
/>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Your Support Builds Trust and Transformation
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Every case is reviewed, every contribution is tracked, and every outcome is shared with our community.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="border-t border-slate-200 bg-slate-100 py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Ready to Make a Difference Today?
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/sponsor"
              className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white shadow hover:bg-teal-800 transition"
            >
              View Cases to Sponsor
            </Link>
            <Link
              href="/contacts"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}