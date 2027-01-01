import { NextResponse } from "next/server";
import { noStoreJson } from "@/lib/http/public-api-security";

export const dynamic = "force-dynamic";

// Answers a request Chrome DevTools makes during local development.
export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return noStoreJson({ error: "Not found" }, 404);
  }

  return NextResponse.json({}, { status: 200 });
}
