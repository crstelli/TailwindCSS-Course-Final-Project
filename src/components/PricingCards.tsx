import { Check } from "lucide-react";

function PricingCards() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Texts */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Pricing
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Pricing plans for teams of all sizes
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-slate-600">
            Choose the perfect plan for your needs. Always know what you'll pay.
          </p>
        </div>

        {/* Cards */}
        <div className="isolate mx-auto mt-16 max-w-md grid-cols-1 gap-y-8 grid sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8">
          <div className="ring-1 ring-slate-200 rounded-3xl bg-whte p-8 xl:p-10 shadow-sm transition-all duration-300">
            <h3 className="text-lg font-semibold leading-8 text-slate-900">
              Basic
            </h3>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Everything necessary to get started.
            </p>

            <p className="mt-6 flex items-baseline text-slate-600">
              <span className="text-4xl font-bold tracking-tight text-slate-900">
                19$
              </span>
              <span className="text-sm font-semibold leading-6 text-slate-600">
                /month
              </span>
            </p>
            <a
              href="#"
              className="bg-white text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 mt-6 block rounded-xl px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outile-2 focus-visible:outile-offset-2 focus-visible:outline-indigo-600 transition-colors"
            >
              Buy plan
            </a>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />5
                products
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Up to 1,000 subscribers
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Basic analytics
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                48-hour support response
              </li>
            </ul>
          </div>

          <div className="ring-2 ring-indigo-600 z-1 scale-105 rounded-3xl bg-whte p-8 xl:p-10 shadow-sm transition-all duration-300">
            <div className="flex items-center justify-between gap-x-4">
              <h3 className="text-lg font-semibold leading-8 text-indigo-600">
                Essential
              </h3>
              <p className="rounded-full bg-indigo-50 px-2.5 py-1 text-sm font-semibold leading-5 text-indigo-600">
                Most Popular
              </p>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Perfect for growing businesses.
            </p>
            <p className="mt-6 flex items-baseline text-slate-600">
              <span className="text-4xl font-bold tracking-tight text-slate-900">
                49$
              </span>
              <span className="text-sm font-semibold leading-6 text-slate-600">
                /month
              </span>
            </p>
            <a
              href="#"
              className="bg-indigo-600 text-white hover:bg-indigo-500 mt-6 block rounded-xl px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outile-2 focus-visible:outile-offset-2 focus-visible:outline-indigo-600 transition-colors"
            >
              Buy plan
            </a>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                25 products
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Up to 10,000 subscribers
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Advanced analytics
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                24-hour support response
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Marketing automations
              </li>
            </ul>
          </div>

          <div className="ring-1 ring-slate-200 rounded-3xl bg-whte p-8 xl:p-10 shadow-sm transition-all duration-300">
            <h3 className="text-lg font-semibold leading-8 text-slate-900">
              Growth
            </h3>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Advanced features for scaling teams.
            </p>
            <p className="mt-6 flex items-baseline text-slate-600">
              <span className="text-4xl font-bold tracking-tight text-slate-900">
                99$
              </span>
              <span className="text-sm font-semibold leading-6 text-slate-600">
                /month
              </span>
            </p>
            <a
              href="#"
              className="bg-white text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 mt-6 block rounded-xl px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outile-2 focus-visible:outile-offset-2 focus-visible:outline-indigo-600 transition-colors"
            >
              Buy plan
            </a>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Unlimited products
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Unlimited subscribers
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Custom reporting
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                1-hour support response
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Marketing automations
              </li>

              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-indigo-600" />
                Custom integrations
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export { PricingCards };
