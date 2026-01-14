"use client";

import React from "react";
import Link from "next/link";
import { IncidentTable } from "@/components/IncidentTable";
import { incidentApi } from "@/lib/incident.api";
import type { Incident } from "@/types/incident";

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{label}</div>
      <div className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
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
      const data = await incidentApi.list(); // ✅ ยิง backend จริง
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
      await incidentApi.remove(id); // ✅ ยิง backend จริง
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
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white px-4 py-10 dark:from-black dark:to-black">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-[28px] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-zinc-200 to-transparent blur-2xl dark:from-zinc-800" />
          <div className="absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-gradient-to-br from-zinc-100 to-transparent blur-2xl dark:from-zinc-900" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Incident Management
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                Incident Reports
              </h1>
              <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
                Track safety & maintenance incidents, keep status updated, and manage reports in one place.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/incidents/new"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-zinc-800 hover:to-zinc-700 dark:from-white dark:to-zinc-200 dark:text-zinc-900 dark:hover:from-zinc-100 dark:hover:to-white"
              >
                + Create Incident
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total" value={total} />
          <StatCard label="Open" value={open} />
          <StatCard label="In Progress" value={inProgress} />
          <StatCard label="Success" value={success} />
        </div>

        {err ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-rose-800 dark:border-rose-900/40 dark:bg-rose-950/25 dark:text-rose-200">
            {err}
          </div>
        ) : null}

        {loading ? (
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="animate-pulse space-y-3">
              <div className="h-4 w-48 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-10 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-10 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-10 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
        ) : (
          <IncidentTable incidents={items} onDelete={onDelete} />
        )}
      </div>
    </div>
  );
}
