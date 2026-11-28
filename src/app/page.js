
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  ClipboardList,
  Clock3,
  Building2,
  CheckCircle2,
  Menu,
  Users,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "Easy Complaint Filing",
    description:
      "Report road damage, water issues, waste management and other civic problems in a few simple steps.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: MapPin,
    title: "Location Based Reporting",
    description:
      "Provide the location of civic issues so the responsible department can identify the problem.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Clock3,
    title: "Real-Time Tracking",
    description:
      "Follow your complaint from submission to resolution using a unique tracking ID.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Governance",
    description:
      "Improve accountability through structured complaint management and status updates.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const steps = [
  {
    number: "01",
    title: "Report an issue",
    description:
      "Describe the civic problem, select a category and share its location.",
  },
  {
    number: "02",
    title: "Get a tracking ID",
    description:
      "Receive a unique complaint reference to follow your submission.",
  },
  {
    number: "03",
    title: "Track resolution",
    description:
      "Monitor progress as the responsible department works on your complaint.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8FAFC] text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <Building2 size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Civic<span className="text-indigo-600">Connect</span>
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-[2px] text-slate-400">
                Better communities
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-indigo-600">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-indigo-600">
              How it works
            </a>
            <a href="#about" className="transition hover:text-indigo-600">
              About
            </a>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Get started
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            aria-label="Menu"
            className="rounded-lg p-2 text-slate-700 sm:hidden"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-indigo-200/30 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 top-64 h-[350px] w-[350px] rounded-full bg-blue-200/30 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-semibold text-indigo-700 shadow-sm">
              <Sparkles size={14} />
              A smarter way to improve your community
            </div>

            <h2 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl lg:text-[68px]">
              Your voice.
              <br />
              Your city.
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                Your impact.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              Civic issues deserve attention and action. Report problems,
              connect with the right departments, and track every step
              towards a better community.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="group flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Report an issue
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/login"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-600"
              >
                Track your complaint
                <ChevronRight size={17} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Simple reporting
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Transparent tracking
              </span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative mx-auto w-full max-w-[530px]">
            <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-br from-indigo-200/60 to-blue-100/30 blur-2xl" />

            <div className="relative rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-2xl shadow-slate-300/50 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Citizen dashboard
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">
                    Complaint overview
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <ClipboardList size={22} />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-indigo-50 p-4">
                  <p className="text-xs font-medium text-indigo-500">
                    Total complaints
                  </p>
                  <p className="mt-2 text-3xl font-bold text-indigo-950">
                    --
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-xs font-medium text-emerald-600">
                    Resolved
                  </p>
                  <p className="mt-2 text-3xl font-bold text-emerald-950">
                    --
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-800">
                    Complaint tracking
                  </p>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-semibold text-amber-600">
                    Demo preview
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      title: "Road maintenance",
                      id: "Awaiting submission",
                      status: "Pending",
                      color: "bg-amber-100 text-amber-700",
                    },
                    {
                      title: "Waste management",
                      id: "Awaiting submission",
                      status: "In progress",
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      title: "Water supply",
                      id: "Awaiting submission",
                      status: "Resolved",
                      color: "bg-emerald-100 text-emerald-700",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                          <ClipboardList size={17} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {item.id}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.color}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-950 p-4 text-white">
                <ShieldCheck size={25} className="shrink-0 text-indigo-300" />
                <div>
                  <p className="text-sm font-semibold">
                    Transparent governance
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Every complaint deserves accountability.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Track every step
                </p>
                <p className="text-xs text-slate-400">
                  From report to resolution
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-y border-slate-100 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-indigo-600">
              Platform features
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Everything starts with a better way to report.
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              One platform to connect citizens, civic authorities and
              departments for more accountable public services.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                    Learn more
                    <ArrowUpRight
                      size={16}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-indigo-600">
                Simple process
              </p>

              <h2 className="mt-4 max-w-lg text-4xl font-bold leading-tight tracking-tight text-slate-950">
                From a reported problem to a real solution.
              </h2>

              <p className="mt-5 max-w-lg leading-8 text-slate-500">
                CivicConnect makes it easier for people to raise concerns
                and follow their progress without unnecessary complexity.
              </p>

              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Join CivicConnect
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="space-y-5">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-6 text-center lg:flex-row lg:px-10 lg:text-left">
          <div className="max-w-2xl">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-indigo-300 lg:justify-start">
              <Users size={18} />
              Citizen-powered change
            </div>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Better cities begin with people who care.
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              CivicConnect is designed to make civic issue reporting
              accessible, transparent and accountable.
            </p>
          </div>

          <Link
            href="/register"
            className="flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-slate-950 transition hover:bg-indigo-100"
          >
            Get started today
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row lg:px-10">
          <div className="flex items-center gap-2">
            <Building2 size={19} className="text-indigo-600" />
            <span className="font-bold text-slate-900">
              CivicConnect
            </span>
          </div>

          <p className="text-xs text-slate-400">
            © 2026 CivicConnect. Building better
            communities together.
          </p>

          <p className="text-xs font-medium text-slate-500">
            A smarter civic experience.
          </p>
        </div>
      </footer>
    </main>
  );
}
