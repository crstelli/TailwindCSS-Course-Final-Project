function Navbar() {
  return (
    <nav className="z-1 sticky top-0 left-0 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <img className="size-5" src="logo.svg" alt="logo" />
            </div>
            <span className="text-xl font-bold text-slate-900">
              TailwindShowcase
            </span>
          </div>

          {/* Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a
                href="#features"
                className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
              >
                Features
              </a>

              <a
                href="#components"
                className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
              >
                Components
              </a>

              <a
                href="#pricing"
                className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
              >
                Pricing
              </a>

              <a
                href="#resources"
                className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
              >
                Resources
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              Get Started
            </a>
          </div>

          <div className="flex md:hidden">
            <img className="size-6" src="menu.svg" alt="menu" />
          </div>
        </div>

        {/* Mobile Menu */}
        {/* <div className="md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            <a
              href="#features"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            >
              Features
            </a>

            <a
              href="#components"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            >
              Components
            </a>

            <a
              href="#pricing"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            >
              Pricing
            </a>

            <a
              href="#resources"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            >
              Resources
            </a>
            <a
              href="#"
              className="mt-4 block w-full rounded-lg bg-indigo-600 px-3 py-2 text-center font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              Get Started
            </a>
          </div>
        </div> */}
      </div>
    </nav>
  );
}

export { Navbar };
