
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Building2,
  ArrowRight,
  Users,
} from "lucide-react";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import LogoutButton from "@/app/dashboard/logout-button";

export const instant = false;

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const [
    total,
    pending,
    inProgress,
    resolved,
    rejected,
    citizenCount,
    departmentCount,
  ] = await Promise.all([
    prisma.complaint.count(),
    prisma.complaint.count({ where: { status: "PENDING" } }),
    prisma.complaint.count({ where: { status: "IN_PROGRESS" } }),
    prisma.complaint.count({ where: { status: "RESOLVED" } }),
    prisma.complaint.count({ where: { status: "REJECTED" } }),
    prisma.user.count({ where: { role: "CITIZEN" } }),
    prisma.department.count(),
  ]);

  const stats = [
    {
      label: "Total complaints",
      value: total,
      icon: ClipboardList,
      color: "text-slate-700",
      bg: "bg-slate-100",
    },
    {
      label: "Pending",
      value: pending,
      icon: Clock,
      color: "text-amber-700",
      bg: "bg-amber-50",
    },
    {
      label: "In progress",
      value: inProgress,
      icon: ShieldCheck,
      color: "text-blue-700",
      bg: "bg-blue-50",
    },
    {
      label: "Resolved",
      value: resolved,
      icon: CheckCircle2,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
    },
    {
      label: "Rejected",
      value: rejected,
      icon: XCircle,
      color: "text-red-700",
      bg: "bg-red-50",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">CivicConnect</p>
              <p className="text-xs text-slate-500">Administration portal</p>
            </div>
          </Link>

          <LogoutButton />
        </header>

        <section className="mt-10 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Admin control center
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome, {session.user.name || "Administrator"}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
            Monitor civic complaints, coordinate departments and track
            resolution progress from one central dashboard.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/admin/complaints"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Manage complaints <ArrowRight size={16} />
            </Link>

            <Link
              href="/admin/departments"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Manage departments <Building2 size={16} />
            </Link>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Complaint overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Live statistics from your database.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}>
                    <Icon size={20} />
                  </div>

                  <p className="mt-5 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
                <Users size={21} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {citizenCount}
                </p>
                <p className="text-sm text-slate-500">Registered citizens</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-700">
                <Building2 size={21} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {departmentCount}
                </p>
                <p className="text-sm text-slate-500">Active departments</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/admin/complaints"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
          >
            <ClipboardList className="text-emerald-700" size={25} />
            <h3 className="mt-4 font-bold text-slate-900">
              Complaint management
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Review submissions, view evidence, update status and assign
              departments.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
              Open complaints <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            href="/admin/departments"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
          >
            <Building2 className="text-emerald-700" size={25} />
            <h3 className="mt-4 font-bold text-slate-900">
              Department management
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Create and manage departments responsible for resolving
              citizen complaints.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
              Open departments <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </span>
          </Link>
        </section>

        <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
          CivicConnect Administration · Secure management portal
        </footer>
      </div>
    </main>
  );
}
