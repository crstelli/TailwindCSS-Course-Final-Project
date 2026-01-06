function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="text-center">
        {/* Tag */}
        <div className="mx-auto mb-6 flex max-w-fit items-center justify-center space-x-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 shadow-sm transition-colors hover:bg-slate-100">
          <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            New
          </span>
          <span className="text-sm font-medium text-slate-600">
            Tailwind CSS Showcase v2.0 is here
          </span>
          <img className="size-4" src="arrow-right.svg" alt="arrow right" />
        </div>

        {/* Main Title */}
        <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          Build modern websites with{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-violet-600">
            speed and precision
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          A complete showcase of common web design patterns built with Tailwind
          CSS. Clean, responsive, and accessible components ready for your next
          project.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="#"
            className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-indigo-600 transition-all focus-visible:outline-offset-2"
          >
            Start Building
          </a>

          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold leading-6 text-slate-900 hover:text-indigo-600 transition-colors"
          >
            <img src="github.svg" alt="github logo" />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export { Hero };
