"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IncidentForm } from "@/components/IncidentForm";
import { incidentApi } from "@/lib/incident.api";

export default function NewIncidentPage() {
  const router = useRouter();

  return (
  <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-amber-50 px-4 py-10">
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/incidents"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white"
        >
          ← Back
        </Link>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white/80 shadow-sm backdrop-blur">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-sky-300/45 via-indigo-300/35 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-gradient-to-br from-amber-300/35 via-pink-300/25 to-transparent blur-3xl" />

        <div className="relative border-b border-slate-200 bg-gradient-to-b from-white/80 to-sky-50/60 p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500" />
            New report
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
            Create Incident
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add details and submit. You can edit it later anytime.
          </p>
        </div>

        <div className="relative p-6">
          <IncidentForm
            mode="create"
            onSubmit={async (payload) => {
              await incidentApi.create(payload);
              router.push("/incidents");
              router.refresh();
            }}
          />
        </div>
      </div>
    </div>
  </div>
);

}
