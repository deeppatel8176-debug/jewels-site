import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const serverSupabase = await createServerSupabase();
  const adminSupabase = createAdminSupabase();

  if (serverSupabase && adminSupabase) {
    const {
      data: { user },
    } = await serverSupabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: profile } = await adminSupabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Admin role required" }, { status: 403 });
    }

    const { rates, autoRecalculate } = await req.json();
    for (const r of rates) {
      await adminSupabase
        .from("metal_rates")
        .upsert(
          {
            metal_key: r.metal_key,
            rate_per_gram: r.rate_per_gram,
            auto_recalculate: Boolean(autoRecalculate),
            updated_at: new Date().toISOString(),
          },
          { onConflict: "metal_key" }
        );
    }
  }

  return NextResponse.json({ ok: true });
}
