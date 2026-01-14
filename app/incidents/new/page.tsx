"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IncidentForm } from "@/components/IncidentForm";
import { incidentApi } from "@/lib/incident.api";

export default function NewIncidentPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white px-4 py-10 dark:from-black dark:to-black">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/incidents"
            className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900/30"
          >
            ← Back
          </Link>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 p-6 dark:border-zinc-800 dark:from-zinc-950 dark:to-zinc-950">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              New report
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              Create Incident
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Add details and submit. You can edit it later anytime.
            </p>
          </div>

          <div className="p-6">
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
