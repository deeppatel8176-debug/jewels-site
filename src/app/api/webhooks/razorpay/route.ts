import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/format";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      return NextResponse.json(
        { error: "RAZORPAY_WEBHOOK_SECRET is not configured." },
        { status: 500 }
      );
    }

    if (!signature) {
      return NextResponse.json(
        { error: "Missing x-razorpay-signature header." },
        { status: 400 }
      );
    }

    // Verify HMAC SHA256 signature on server
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    if (expectedSignature !== signature) {
      return NextResponse.json(
        { error: "Invalid Razorpay webhook signature." },
        { status: 401 }
      );
    }

    const event = JSON.parse(rawBody);
    if (event.event !== "payment.captured" && event.event !== "order.paid") {
      return NextResponse.json({ received: true });
    }

    const paymentEntity = event.payload?.payment?.entity;
    const razorpayOrderId: string | undefined = paymentEntity?.order_id;
    const razorpayPaymentId: string | undefined = paymentEntity?.id;

    if (!razorpayOrderId) {
      return NextResponse.json({ error: "Missing order_id in payload." }, { status: 400 });
    }

    const adminSupabase = createAdminSupabase();
    if (adminSupabase) {
      // Mark order paid
      const { data: order, error: updateErr } = await adminSupabase
        .from("orders")
        .update({
          payment_status: "paid",
          razorpay_payment_id: razorpayPaymentId ?? null,
        })
        .eq("razorpay_order_id", razorpayOrderId)
        .select("*")
        .single();

      if (updateErr || !order) {
        return NextResponse.json({ error: "Order not found." }, { status: 404 });
      }

      // Atomically decrement stock_quantity for ready-to-ship variants
      const { data: orderItems } = await adminSupabase
        .from("order_items")
        .select("variant_id, quantity")
        .eq("order_id", order.id);

      if (orderItems && orderItems.length > 0) {
        for (const item of orderItems) {
          await adminSupabase.rpc("decrement_variant_stock", {
            p_variant_id: item.variant_id,
            p_qty: item.quantity,
          });
        }
      }

      // Send transactional confirmation emails via Resend
      const resendKey = process.env.RESEND_API_KEY;
      if (resendKey) {
        const resend = new Resend(resendKey);
        const fromEmail =
          process.env.RESEND_FROM_EMAIL ??
          "Gunvantlal & Sons <concierge@gunvantlalandsons.in>";
        const ownerEmail =
          process.env.OWNER_NOTIFICATION_EMAIL ??
          "concierge@gunvantlalandsons.in";

        await Promise.allSettled([
          resend.emails.send({
            from: fromEmail,
            to: order.customer_email,
            subject: `Order Confirmed — ${order.order_number} | Gunvantlal & Sons, Surat`,
            html: `
              <h2>Thank you for your patronage, ${order.customer_name}.</h2>
              <p>Your insured jewellery order <strong>${order.order_number}</strong> has been confirmed.</p>
              <p><strong>Total Paid (Incl. 3% GST):</strong> ${formatINR(order.total_amount)}</p>
              <p>Our Surat master team is now preparing your BIS HUID / IGI / GIA certification dossier and insured vault dispatch.</p>
            `,
          }),
          resend.emails.send({
            from: fromEmail,
            to: ownerEmail,
            subject: `[New Paid Order] ${order.order_number} — ${formatINR(order.total_amount)}`,
            html: `
              <h3>New Paid Order Received</h3>
              <p>Order: ${order.order_number}</p>
              <p>Patron: ${order.customer_name} (${order.customer_phone})</p>
              <p>Total: ${formatINR(order.total_amount)}</p>
              <p>Razorpay Payment ID: ${razorpayPaymentId ?? "N/A"}</p>
            `,
          }),
        ]);
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Webhook processing error." },
      { status: 500 }
    );
  }
}
