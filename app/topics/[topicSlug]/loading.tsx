export default function Loading() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] px-4 py-8">
      <div className="mx-auto max-w-[1100px] animate-pulse">
        <div className="mb-5 h-4 w-32 rounded bg-slate-200" />
        <div className="mb-6 h-24 rounded-xl border border-slate-200 bg-white" />
        <div className="mb-6 h-10 w-72 rounded bg-slate-200" />
        {[0, 1, 2].map((item) => (
          <div key={item} className="mb-5 rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-5 h-5 w-3/4 rounded bg-slate-200" />
            {[0, 1, 2, 3, 4].map((option) => (
              <div key={option} className="mb-2 h-10 rounded-lg bg-slate-100" />
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
