
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, Plus, RefreshCw } from "lucide-react";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadDepartments() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/departments");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load departments.");
      }

      setDepartments(data.departments);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDepartments();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/admin/departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not create department.");
      }

      setName("");
      setDescription("");
      setSuccess("Department created successfully.");
      await loadDepartments();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft size={16} /> Admin dashboard
        </Link>

        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Administration
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Department Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create departments to organize and manage civic complaints.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Plus size={22} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Add a department</h2>
              <p className="text-sm text-slate-500">
                Enter the department details below.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Department name
              </label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Roads & Public Works"
                maxLength={100}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>
              <input
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Brief department responsibilities"
                maxLength={500}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            <Plus size={17} />
            {saving ? "Creating..." : "Create department"}
          </button>
        </form>

        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Existing departments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {departments.length} department(s) registered
              </p>
            </div>

            <button
              onClick={loadDepartments}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              <RefreshCw size={15} /> Refresh
            </button>
          </div>

          {loading ? (
            <p className="mt-6 text-sm text-slate-500">
              Loading departments...
            </p>
          ) : departments.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <Building2 className="mx-auto text-slate-400" size={34} />
              <p className="mt-3 font-semibold text-slate-800">
                No departments created yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Use the form above to add your first department.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {departments.map((department) => (
                <article
                  key={department.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Building2 size={20} />
                    </div>
                    <h3 className="font-bold text-slate-900">
                      {department.name}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    {department.description || "No description provided."}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
