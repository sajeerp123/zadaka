import GalleryGrid from "./GalleryGrid";

export const dynamic = "force-dynamic";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-slate-50/60 pb-20">
      {/* Hero Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-900 via-teal-800 to-slate-900 py-20 text-white">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-400/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-teal-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-teal-300 border border-teal-400/20 mb-4">
            Visual Journal
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Moments of Impact & Hope
          </h1>
          <p className="mt-4 text-base text-teal-100/90 max-w-2xl mx-auto sm:text-lg leading-relaxed">
            Transparent visual records from our ground activities, verified field distributions, and community transformation projects.
          </p>
        </div>
      </section>

      {/* Main Interactive Gallery Grid */}
      <section className="mx-auto max-w-7xl px-4 -mt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white/60 p-6 sm:p-10 backdrop-blur-xl border border-slate-200/60 shadow-sm">
          <GalleryGrid />
        </div>
      </section>
    </main>
  );
}