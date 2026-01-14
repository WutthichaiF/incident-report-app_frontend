import { NextResponse } from "next/server";
import type { Incident } from "@/types/incident";

declare global {
  // eslint-disable-next-line no-var
  var __INCIDENTS__: Incident[] | undefined;
}

function store(): Incident[] {
  if (!globalThis.__INCIDENTS__) globalThis.__INCIDENTS__ = [];
  return globalThis.__INCIDENTS__!;
}

function findIndex(id: string) {
  return store().findIndex((x) => x.id === id);
}

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  const idx = findIndex(ctx.params.id);
  if (idx === -1) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(store()[idx]);
}

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const idx = findIndex(ctx.params.id);
  if (idx === -1) return NextResponse.json({ message: "Not found" }, { status: 404 });

  const body = await req.json();
  const current = store()[idx];

  const updated: Incident = {
    ...current,
    title: String(body.title ?? current.title),
    description: String(body.description ?? current.description),
    category: body.category ?? current.category,
    status: body.status ?? current.status,
  };

  store()[idx] = updated;
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, ctx: { params: { id: string } }) {
  const idx = findIndex(ctx.params.id);
  if (idx === -1) return NextResponse.json({ message: "Not found" }, { status: 404 });

  store().splice(idx, 1);
  return NextResponse.json({ ok: true });
}
