function Statistics() {
  return (
    <section className="bg-white py-12 sm:py-16 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leadin-7 text-indigo-600">
            Trusted by developers
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built for scale and performance
          </p>
          <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div className="mx-auto flex max-w-xs flex-col gap-y-2">
              <dt className="text-base leading-7 text-slate-600">
                Components Ready
              </dt>
              <dd className="order-first text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                500+
              </dd>
            </div>

            <div className="mx-auto flex max-w-xs flex-col gap-y-2">
              <dt className="text-base leading-7 text-slate-600">Downloads</dt>
              <dd className="order-first text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                25k
              </dd>
            </div>

            <div className="mx-auto flex max-w-xs flex-col gap-y-2">
              <dt className="text-base leading-7 text-slate-600">
                Custom Rating
              </dt>
              <dd className="order-first text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                4.9/5
              </dd>
            </div>

            <div className="mx-auto flex max-w-xs flex-col gap-y-2">
              <dt className="text-base leading-7 text-slate-600">
                Support Response
              </dt>
              <dd className="order-first text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {"<"} 24h
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export { Statistics };
