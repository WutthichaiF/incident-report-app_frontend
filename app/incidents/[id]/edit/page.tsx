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
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-amber-50 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/incidents"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white"
          >
            ← Back
          </Link>

          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur">
            ID: <span className="ml-2 font-mono text-slate-800">{id}</span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white/80 shadow-sm backdrop-blur">
          {/* blobs */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-sky-300/45 via-indigo-300/35 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-gradient-to-br from-amber-300/35 via-pink-300/25 to-transparent blur-3xl" />

          <div className="relative border-b border-slate-200 bg-gradient-to-b from-white/80 to-sky-50/60 p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-sky-500 to-amber-400" />
              Edit report
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
              Edit Incident
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Update information and save changes.
            </p>
          </div>

          <div className="relative p-6">
            {err ? (
              <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
                {err}
              </div>
            ) : null}

            {loading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-12 rounded-2xl bg-slate-200/70" />
                <div className="h-40 rounded-2xl bg-slate-200/70" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-12 rounded-2xl bg-slate-200/70" />
                  <div className="h-12 rounded-2xl bg-slate-200/70" />
                </div>
                <div className="h-12 rounded-2xl bg-slate-200/70" />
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
