"use client";

import React from "react";
import Link from "next/link";
import { IncidentTable } from "@/components/IncidentTable";
import { incidentApi } from "@/lib/incident.api";
import type { Incident } from "@/types/incident";

function StatCard({
  label,
  value,
  tone = "sky",
}: {
  label: string;
  value: string | number;
  tone?: "sky" | "amber" | "violet" | "emerald";
}) {
  const toneCls =
    tone === "sky"
      ? "border-sky-200/60 bg-gradient-to-br from-sky-50 to-white"
      : tone === "amber"
      ? "border-amber-200/60 bg-gradient-to-br from-amber-50 to-white"
      : tone === "violet"
      ? "border-violet-200/60 bg-gradient-to-br from-violet-50 to-white"
      : "border-emerald-200/60 bg-gradient-to-br from-emerald-50 to-white";

  const dotCls =
    tone === "sky"
      ? "from-sky-400 to-sky-600"
      : tone === "amber"
      ? "from-amber-400 to-amber-600"
      : tone === "violet"
      ? "from-violet-400 to-violet-600"
      : "from-emerald-400 to-emerald-600";

  return (
    <div
      className={[
        "rounded-3xl border p-5 shadow-sm",
        "backdrop-blur",
        "transition hover:-translate-y-0.5 hover:shadow-md",
        toneCls,
      ].join(" ")}
    >
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-600">{label}</div>
        <div className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${dotCls}`} />
      </div>

      <div className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

export default function IncidentsPage() {
  const [items, setItems] = React.useState<Incident[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [err, setErr] = React.useState("");

  async function load() {
    try {
      setErr("");
      setLoading(true);
      const data = await incidentApi.list();
      setItems(data);
    } catch (e: any) {
      setErr(e?.message ?? "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  async function onDelete(id: string) {
    try {
      await incidentApi.remove(id);
      await load();
    } catch (e: any) {
      setErr(e?.message ?? "Failed to delete");
    }
  }

  const total = items.length;
  const open = items.filter((x) => x.status === "Open").length;
  const inProgress = items.filter((x) => x.status === "In Progress").length;
  const success = items.filter((x) => x.status === "Success").length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-violet-50 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur">
          {/* Color blobs */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-sky-300/50 via-indigo-300/40 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute -left-28 -bottom-28 h-72 w-72 rounded-full bg-gradient-to-br from-pink-300/40 via-amber-300/35 to-transparent blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500" />
                Incident Management
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900">
                Incident Reports
              </h1>

              <p className="mt-2 max-w-xl text-sm text-slate-600">
                Track safety & maintenance incidents, keep status updated, and manage reports in one place.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/incidents/new"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-sky-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 active:brightness-95"
              >
                + Create Incident
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total" value={total} tone="violet" />
          <StatCard label="Open" value={open} tone="amber" />
          <StatCard label="In Progress" value={inProgress} tone="sky" />
          <StatCard label="Success" value={success} tone="emerald" />
        </div>

        {err ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-rose-800">
            {err}
          </div>
        ) : null}

        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="animate-pulse space-y-3">
              <div className="h-4 w-48 rounded bg-slate-200" />
              <div className="h-10 w-full rounded bg-slate-200" />
              <div className="h-10 w-full rounded bg-slate-200" />
              <div className="h-10 w-full rounded bg-slate-200" />
            </div>
          </div>
        ) : (
          <IncidentTable incidents={items} onDelete={onDelete} />
        )}
      </div>
    </div>
  );
}
