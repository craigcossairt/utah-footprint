import { NextResponse } from "next/server";
import { demoMode } from "@/lib/demo-mode";

export async function GET() {
  return NextResponse.json({ mode: demoMode(), at: new Date().toISOString() });
}
