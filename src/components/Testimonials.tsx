import { Star } from "lucide-react";

function Testimonials() {
  return (
    <section className="bg-white py-24 sm:py-32">
      {/* Texts */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-600">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold text-slate-900 tracking-tight sm:text-4xl">
            We have worked with thousands of amazing people
          </p>
        </div>

        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
              <div className="flex gap-1 mb-4">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
              </div>
              <blockquote className="text-slate-700 leading-relaxed">
                "Laborum quis quam. Dolorum et ut quod quia. Voluptas numquam
                delectus nihil. Aut enim doloremque et ipsam."
              </blockquote>
              <div className="mt-6 flex items-center gap-x-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="profile image"
                  className="size-10 rounded-full bg-slate-50"
                />
                <div>
                  <div className="font-semibold text-slate-900">
                    Leslie Alexander
                  </div>
                  <div className="text-sm leading-6 text-slate-600">
                    Co-Founder / CEO
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
              <div className="flex gap-1 mb-4">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
              </div>
              <blockquote className="text-slate-700 leading-relaxed">
                "Aut reprehenderit voluptatem eum asperiores beatae id. Iure
                molestiae ipsam ut officia rem nulla blanditiis."
              </blockquote>
              <div className="mt-6 flex items-center gap-x-4">
                <img
                  src="https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="profile image"
                  className="size-10 rounded-full bg-slate-50"
                />
                <div>
                  <div className="font-semibold text-slate-900">
                    Michael Foster
                  </div>
                  <div className="text-sm leading-6 text-slate-600">CTO</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
              <div className="flex gap-1 mb-4">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <Star className="size-4 fill-amber-400 text-amber-400" />
              </div>
              <blockquote className="text-slate-700 leading-relaxed">
                "Voluptas quos itaque ipsam in voluptatem est. Iste eos
                blanditiis repudiandae. Quod et maxime sed illo."
              </blockquote>
              <div className="mt-6 flex items-center gap-x-4">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="profile image"
                  className="size-10 rounded-full bg-slate-50"
                />
                <div>
                  <div className="font-semibold text-slate-900">
                    Dries Vincent
                  </div>
                  <div className="text-sm leading-6 text-slate-600">
                    Product Manager
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Testimonials };
