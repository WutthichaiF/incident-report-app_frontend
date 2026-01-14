"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { IncidentForm } from "@/components/IncidentForm";
import { incidentApi } from "@/lib/incident.api";
import type { Incident } from "@/types/incident";

export default function EditIncidentPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [data, setData] = React.useState<Incident | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [err, setErr] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        setErr("");
        setLoading(true);
        const it = await incidentApi.get(id); // ✅ ยิง backend จริง
        setData(it);
      } catch (e: any) {
        setErr(e?.message ?? "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white px-4 py-10 dark:from-black dark:to-black">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/incidents"
            className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900/30"
          >
            ← Back
          </Link>

          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
            ID: <span className="ml-2 font-mono">{id}</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 p-6 dark:border-zinc-800 dark:from-zinc-950 dark:to-zinc-950">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              Edit report
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              Edit Incident
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Update information and save changes.
            </p>
          </div>

          <div className="p-6">
            {err ? (
              <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800 dark:border-rose-900/40 dark:bg-rose-950/25 dark:text-rose-200">
                {err}
              </div>
            ) : null}

            {loading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-12 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-40 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-12 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
                  <div className="h-12 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
                </div>
                <div className="h-12 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
              </div>
            ) : data ? (
              <IncidentForm
                mode="edit"
                initial={data}
                onSubmit={async (payload) => {
                  await incidentApi.update(id, payload); 
                  router.push("/incidents");
                  router.refresh();
                }}
                onDelete={async () => {
                  await incidentApi.remove(id); 
                  router.push("/incidents");
                  router.refresh();
                }}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
