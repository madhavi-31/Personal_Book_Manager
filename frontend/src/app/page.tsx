export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <span className="font-semibold">Personal Book Manager</span>
        <div className="flex gap-4 text-sm">
          <a className="py-2" href="/login">Login</a>
          <a className="rounded bg-zinc-900 px-3 py-2 text-white" href="/signup">
            Get started
          </a>
        </div>
      </nav>
      <section className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium text-indigo-700">Read with intention</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            A clear view of every book you are reading.
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-zinc-600">
            Organize titles, authors, tags, and reading status in a focused personal collection.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-md bg-zinc-900 px-4 py-2.5 text-white" href="/signup">
              Create account
            </a>
            <a className="rounded-md border border-zinc-300 px-4 py-2.5" href="/login">
              Login
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 rounded-xl bg-zinc-100 p-5">
          {[
            ["Want to Read", "12"],
            ["Reading", "3"],
            ["Completed", "28"],
            ["Collection", "43"],
          ].map(([label, value]) => (
            <div className="rounded-lg border bg-white p-5" key={label}>
              <p className="text-sm text-zinc-500">{label}</p>
              <p className="mt-2 text-2xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
