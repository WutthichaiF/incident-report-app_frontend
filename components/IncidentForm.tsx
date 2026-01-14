"use client";

import React from "react";
import { useRouter } from "next/navigation";
import type { Incident } from "@/types/incident";
import { incidentSchema, type IncidentFormValues } from "@/lib/incident.schema";
import {
  type CreateIncidentDTO,
  type UpdateIncidentDTO,
} from "@/lib/incident.api";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function Field({
  label,
  children,
  hint,
  error,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between gap-3">
        <label className="text-sm font-semibold text-slate-900">{label}</label>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
      {children}
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}

type IncidentFormProps =
  | {
    mode: "create";
    initial?: never;
    onSubmit?: (payload: CreateIncidentDTO) => Promise<void>;
    onDelete?: never;
  }
  | {
    mode: "edit";
    initial: Incident;
    onSubmit?: (payload: UpdateIncidentDTO) => Promise<void>;
    onDelete?: () => Promise<void>;
  };

export function IncidentForm(props: IncidentFormProps) {
  const router = useRouter();
  const mode = props.mode;
  const initial = mode === "edit" ? props.initial : undefined;

  const [values, setValues] = React.useState<IncidentFormValues>({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    category: (initial?.category ?? "Safety") as IncidentFormValues["category"],
    status: (initial?.status ?? "Open") as IncidentFormValues["status"],
  });

  const [errors, setErrors] = React.useState<Partial<Record<keyof IncidentFormValues, string>>>({});
  const [loading, setLoading] = React.useState(false);
  const [formError, setFormError] = React.useState("");

  function validate(v: IncidentFormValues) {
    const parsed = incidentSchema.safeParse(v);
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const fieldErrors: Partial<Record<keyof IncidentFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof IncidentFormValues;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    setErrors(fieldErrors);
    return false;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    if (!validate(values)) return;

    const base = {
      title: values.title,
      description: values.description,
      category: values.category,
      status: values.status,
    };

    try {
      setLoading(true);

      if (mode === "create") {
        const payload: CreateIncidentDTO = base;

        if (props.onSubmit) {
          await props.onSubmit(payload);
        } else {
          await createIncident(payload);
          router.push("/incidents");
          router.refresh();
        }
      } else {
        const payload: UpdateIncidentDTO = base;

        if (!initial?.id) throw new Error("Missing incident id");

        if (props.onSubmit) {
          await props.onSubmit(payload);
        } else {
          await updateIncident(initial.id, payload);
          router.push("/incidents");
          router.refresh();
        }
      }
    } catch (err: any) {
      setFormError(err?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (mode !== "edit" || !initial) return;
    setFormError("");

    try {
      setLoading(true);

      if (props.onDelete) {
        await props.onDelete();
      } else {
        await deleteIncident(initial.id);
        router.push("/incidents");
        router.refresh();
      }
    } catch (err: any) {
      setFormError(err?.message ?? "Delete failed");
    } finally {
      setLoading(false);
    }
  }

  const inputBase =
    "w-full rounded-2xl border bg-white/90 px-4 py-3 text-slate-900 shadow-sm outline-none transition " +
    "placeholder:text-slate-400 focus:ring-4";


  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
          <div className="text-sm font-semibold">{mode === "edit" ? "Save failed" : "Create failed"}</div>
          <div className="mt-1 text-sm opacity-90">{formError}</div>
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <Field label="Title" hint="Short & clear" error={errors.title}>
            <input
              value={values.title}
              onChange={(e) => setValues((s) => ({ ...s, title: e.target.value }))}
              className={cn(
                inputBase,
                "border-slate-200 focus:border-sky-300 focus:ring-sky-200/70"
              )}

              placeholder="e.g. Water leak at Floor 2"
            />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field label="Description" hint="What happened?" error={errors.description}>
            <textarea
              value={values.description}
              onChange={(e) => setValues((s) => ({ ...s, description: e.target.value }))}
              className={cn(
                inputBase,
                "min-h-[150px] resize-y border-zinc-200 focus:border-zinc-300 focus:ring-zinc-200/60",
                "dark:border-zinc-800 dark:focus:border-zinc-700 dark:focus:ring-zinc-700/40"
              )}
              placeholder="Describe details, location, and any immediate actions taken..."
            />
          </Field>
        </div>

        <Field label="Category" hint="Type of incident" error={errors.category}>
          <div className="grid grid-cols-2 gap-3">
            {(["Safety", "Maintenance"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setValues((s) => ({ ...s, category: c }))}
                className={cn(
                  "flex items-center justify-center rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                  values.category === c
                    ? "border-sky-400 bg-sky-50 text-sky-800 shadow-sm"
                    : "border-slate-200 bg-white text-slate-800 hover:bg-sky-50/60"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Status" hint="Current progress" error={errors.status}>
          <select
            value={values.status}
            onChange={(e) =>
              setValues((s) => ({ ...s, status: e.target.value as IncidentFormValues["status"] }))
            }
            className={cn(
              inputBase,
              "border-zinc-200 focus:border-zinc-300 focus:ring-zinc-200/60",
              "dark:border-zinc-800 dark:focus:border-zinc-700 dark:focus:ring-zinc-700/40"
            )}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Success">Success</option>
          </select>
        </Field>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          disabled={loading}
          onClick={() => router.push("/incidents")}
          className="rounded-2xl border border-slate-200 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white disabled:opacity-60"
        >
          Cancel
        </button>

        <div className="flex gap-3">
          {mode === "edit" ? (
            <button
              type="button"
              disabled={loading}
              onClick={handleDelete}
              className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 shadow-sm transition hover:bg-rose-100 disabled:opacity-60"
            >
              Delete
            </button>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-gradient-to-r from-sky-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-60"
          >
            {loading ? "Saving..." : mode === "create" ? "Create Incident" : "Save Changes"}
          </button>
        </div>
      </div>
    </form>
  );
}
function createIncident(payload: CreateIncidentDTO) {
  throw new Error("Function not implemented.");
}

function updateIncident(id: string, payload: Partial<CreateIncidentDTO>) {
  throw new Error("Function not implemented.");
}

function deleteIncident(id: string) {
  throw new Error("Function not implemented.");
}

