import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const timestamp = new Date().toISOString();

  try {
    const payload = await getPayload({ config });
    await payload.db.pool.query("SELECT 1");

    return NextResponse.json(
      {
        ok: true,
        db: "ok",
        timestamp,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (err) {
    console.error("Health check failed:", err);

    return NextResponse.json(
      {
        ok: false,
        db: "error",
        timestamp,
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
