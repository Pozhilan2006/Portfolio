import { NextResponse } from "next/server";
import { fetchGithubData } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await fetchGithubData();
    if (!data) {
      return NextResponse.json({ error: "Failed to load GitHub data" }, { status: 500 });
    }
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
