import BrandLogo from "@/components/BrandLogo";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <BrandLogo />
        <div className="flex gap-4 text-sm">
          <a className="py-2 text-slate-700" href="/login">Login</a>
          <a className="rounded-lg bg-indigo-600 px-3 py-2 font-medium text-white shadow-sm" href="/signup">
            Get started
          </a>
        </div>
      </nav>
      <section className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Read with intention</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            A clear view of every book you are reading.
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-slate-600">
            Organize titles, authors, tags, and reading status in a focused personal collection.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white shadow-sm" href="/signup">
              Create account
            </a>
            <a className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-medium text-slate-700" href="/login">
              Login
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 shadow-sm">
          {[
            ["Want to Read", "12"],
            ["Reading", "3"],
            ["Completed", "28"],
            ["Collection", "43"],
          ].map(([label, value]) => (
            <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm" key={label}>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
