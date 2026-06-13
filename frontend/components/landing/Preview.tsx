export default function Preview() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Dashboard Preview
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Clean, intuitive interface designed for traders
          </p>
        </div>

        {/* Preview Box */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl bg-white dark:bg-slate-900">
          <div className="bg-slate-100 dark:bg-slate-800 p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Dashboard mockup - Live integration coming soon
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
