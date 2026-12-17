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

    const { orderId, fulfillment_status, tracking_number } = await req.json();
    await adminSupabase
      .from("orders")
      .update({
        fulfillment_status,
        tracking_number: tracking_number || null,
      })
      .eq("id", orderId);
  }

  return NextResponse.json({ ok: true });
}
