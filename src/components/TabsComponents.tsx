import { BoxIcon, Code, Cpu, Layers } from "lucide-react";

function TabsComponents() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Text */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Interactive Components
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Smooth transitions and state management for delightful user
            interfaces.
          </p>
        </div>

        {/*  Tabs Selection */}
        <div className="mx-auto max-w-4xl">
          <div className="w-full">
            <div className="grid w-full grid-cols-3 rounded-xl bg-slate-100 p-1.5">
              <button className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-offset-2 ring-opacity-60 ring-off-indigo-400 cursor-pointer focus:outline-none focus:ring-2 bg-white text-indigo-600 shadow-sm transition-all duration-200 ease-out">
                <Layers className="size-4" />
                <span className="hidden sm:inline">Design</span>
              </button>

              <button className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-offset-2 ring-opacity-60 ring-off-indigo-400 cursor-pointer focus:outline-none focus:ring-2 text-slate-500 hover:bg-white hover:text-slate-700 transition-all duration-200 ease-out">
                <Code className="size-4" />
                <span className="hidden sm:inline">Design</span>
              </button>

              <button className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-offset-2 ring-opacity-60 ring-off-indigo-400 cursor-pointer focus:outline-none focus:ring-2 text-slate-500 hover:bg-white hover:text-slate-700 transition-all duration-200 ease-out">
                <BoxIcon className="size-4" />
                <span className="hidden sm:inline">Design</span>
              </button>
            </div>
          </div>
        </div>

        {/* <div className="mt-6 min-h-75 rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
          <h3 className="text-xl font-semibold text-slate-900">
            Design System
          </h3>
          <p className="mt-4 text-slate-600">
            Our design system is built on a comprehensive set of tokens that
            ensure consistency across all products. From typography to color
            palettes, every decision is intentional.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="h-20 rounded-lg bg-indigo-600 shadow-sm"></div>
            <div className="h-20 rounded-lg bg-indigo-600/80 shadow-sm"></div>
            <div className="h-20 rounded-lg bg-indigo-600/50 shadow-sm"></div>
            <div className="h-20 rounded-lg bg-indigo-600/30 shadow-sm"></div>
          </div>
        </div> */}

        {/* <div className="mt-6 min-h-75 rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
          <h3 className="text-xl font-semibold text-slate-900">
            Development Workflow
          </h3>
          <p className="mt-4 text-slate-600">
            Built with modern tools for maximum efficiency. Hot module
            replacement, type safety, and automated testing come standard out of
            the box.
          </p>

          <div className="mt-6 rounded-lg bg-slate-900 p-4 font-mono text-sm text-slate-50">
            <div className="flex gap-2">
              <span className="text-indigo-400">$</span>
              <span>npm install @tailwind/showcase</span>
            </div>

            <div className="flex gap-2 mt-2">
              <span className="text-indigo-400">$</span>
              <span>npm install @tailwind/showcase</span>
            </div>

            <div className="flex gap-2 mt-2">
              <span className="text-green-400">Ready in 245ms</span>
            </div>
          </div>
        </div> */}

        <div className="mt-6 min-h-75 rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
          <h3 className="text-xl font-semibold text-slate-900">
            Global Deployment
          </h3>
          <p className="mt-4 text-slate-600">
            Deploy to the edge in seconds. Our infrastructure scales
            automatically to handle millions of requests without breaking a
            sweat.
          </p>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative flex size-32 items-center justify-center rounded-full bg-indigo-100">
              <div className="absolute h-full w-full animate-ping rounded-full bg-indigo-200/75"></div>
              <Cpu className="size-12 text-indigo-600" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { TabsComponents };
