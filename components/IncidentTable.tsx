"use client";

import Link from "next/link";
import type { Incident } from "@/types/incident";
import { ConfirmButton } from "@/components/ConfirmButton";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function Badge({
  tone,
  children,
}: {
  tone: "amber" | "blue" | "green" | "slate";
  children: React.ReactNode;
}) {
  const cls =
    tone === "green"
      ? "bg-emerald-50 text-emerald-800 ring-emerald-600/15"
      : tone === "blue"
      ? "bg-sky-50 text-sky-800 ring-sky-600/15"
      : tone === "amber"
      ? "bg-amber-50 text-amber-900 ring-amber-600/15"
      : "bg-slate-50 text-slate-800 ring-slate-600/15";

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
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm backdrop-blur">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-500 to-amber-400 shadow-sm" />
          <div>
            <div className="text-lg font-extrabold text-slate-900">No incidents yet</div>
            <div className="mt-1 text-sm text-slate-600">Create your first report. You’ll see it appear here instantly.</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="sticky top-0 z-10 bg-white/80 backdrop-blur">
            <tr className="text-xs font-bold uppercase tracking-wide text-slate-500">
              <th className="px-6 py-4">Incident</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {incidents.map((it) => (
              <tr key={it.id} className="group hover:bg-sky-50/60">
                <td className="px-6 py-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-10 w-10 rounded-2xl bg-gradient-to-br from-sky-100 to-amber-50 ring-1 ring-slate-200" />
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900">{it.title}</div>
                      <div className="mt-1 line-clamp-1 text-slate-600">{it.description}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <Badge tone="slate">{it.category}</Badge>
                </td>

                <td className="px-6 py-5">
                  <Badge tone={statusTone(it.status)}>{it.status}</Badge>
                </td>

                <td className="px-6 py-5 text-slate-600">
                  {new Date(it.createdAt).toLocaleString()}
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/incidents/${it.id}/edit`}
                      className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-bold text-sky-700 shadow-sm transition hover:bg-sky-100 hover:text-sky-800"
                    >
                      Edit
                    </Link>

                    <ConfirmButton
                      confirmText="Delete this incident?"
                      onConfirm={() => onDelete(it.id)}
                      className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-bold text-rose-700 shadow-sm transition hover:bg-rose-100 hover:text-rose-800 disabled:opacity-60"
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
