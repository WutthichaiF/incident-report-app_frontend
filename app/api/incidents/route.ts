import { NextResponse } from "next/server";
import type { Incident } from "@/types/incident";

declare global {
  // eslint-disable-next-line no-var
  var __INCIDENTS__: Incident[] | undefined;
}

function store(): Incident[] {
  if (!globalThis.__INCIDENTS__) {
    globalThis.__INCIDENTS__ = [
      {
        id: "1",
        title: "Broken light in hallway",
        description: "Light flickering near room 204",
        category: "Maintenance",
        status: "Open",
        createdAt: new Date().toISOString(),
      },
    ];
  }
  return globalThis.__INCIDENTS__!;
}

export async function GET() {
  const incidents = store().slice().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return NextResponse.json(incidents);
}

export async function POST(req: Request) {
  const body = await req.json();

  const incidents = store();
  const now = new Date().toISOString();
  const newItem: Incident = {
    id: crypto.randomUUID(),
    title: String(body.title ?? ""),
    description: String(body.description ?? ""),
    category: body.category,
    status: body.status,
    createdAt: now,
  };

  incidents.push(newItem);
  return NextResponse.json(newItem, { status: 201 });
}
