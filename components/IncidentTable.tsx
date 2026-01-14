"use client";

import Link from "next/link";
import type { Incident } from "@/types/incident";
import { ConfirmButton } from "@/components/ConfirmButton";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function Badge({ tone, children }: { tone: "amber" | "blue" | "green" | "slate"; children: React.ReactNode }) {
  const cls =
    tone === "green"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/30 dark:text-emerald-300"
      : tone === "blue"
      ? "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950/30 dark:text-sky-300"
      : tone === "amber"
      ? "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-950/30 dark:text-amber-300"
      : "bg-zinc-50 text-zinc-700 ring-zinc-600/20 dark:bg-zinc-900/40 dark:text-zinc-200";

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1", cls)}>
      {children}
    </span>
  );
}

function statusTone(status: Incident["status"]) {
  if (status === "Success") return "green";
  if (status === "In Progress") return "blue";
  return "amber";
}

export function IncidentTable({
  incidents,
  onDelete,
}: {
  incidents: Incident[];
  onDelete: (id: string) => Promise<void>;
}) {
  if (incidents.length === 0) {
    return (
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-700 shadow-sm dark:from-white dark:to-zinc-200" />
          <div>
            <div className="text-lg font-bold text-zinc-900 dark:text-zinc-50">No incidents yet</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Create your first report. You’ll see it appear here instantly.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="sticky top-0 z-10 bg-zinc-50/90 backdrop-blur supports-[backdrop-filter]:bg-zinc-50/70 dark:bg-zinc-900/50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              <th className="px-6 py-4">Incident</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {incidents.map((it) => (
              <tr key={it.id} className="group hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                <td className="px-6 py-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-10 w-10 rounded-2xl bg-gradient-to-br from-zinc-200 to-zinc-100 ring-1 ring-zinc-200 dark:from-zinc-800 dark:to-zinc-900 dark:ring-zinc-800" />
                    <div>
                      <div className="font-bold text-zinc-900 dark:text-zinc-50">{it.title}</div>
                      <div className="mt-1 line-clamp-1 text-zinc-600 dark:text-zinc-400">
                        {it.description}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <Badge tone="slate">{it.category}</Badge>
                </td>

                <td className="px-6 py-5">
                  <Badge tone={statusTone(it.status)}>{it.status}</Badge>
                </td>

                <td className="px-6 py-5 text-zinc-600 dark:text-zinc-400">
                  {new Date(it.createdAt).toLocaleString()}
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/incidents/${it.id}/edit`}
                      className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900/30"
                    >
                      Edit
                    </Link>

                    <ConfirmButton
                      confirmText="Delete this incident?"
                      onConfirm={() => onDelete(it.id)}
                      className="rounded-2xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 shadow-sm transition hover:bg-rose-50 disabled:opacity-60 dark:border-rose-900/40 dark:bg-zinc-950 dark:text-rose-300 dark:hover:bg-rose-950/20"
                    >
                      Delete
                    </ConfirmButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
