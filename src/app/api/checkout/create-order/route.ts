import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getLiveMetalRates, getProducts } from "@/lib/catalog-service";
import { isValidGSTIN, isValidPAN, maskPAN } from "@/lib/format";
import { calculatePriceBreakup, PAN_MANDATORY_THRESHOLD } from "@/lib/pricing";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";

interface CheckoutItemInput {
  productId: string;
  variantId: string;
  quantity: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      billingGstin,
      panNumber,
      shippingAddress,
      items,
    } = body as {
      customerName: string;
      customerEmail: string;
      customerPhone: string;
      billingGstin?: string | null;
      panNumber?: string | null;
      shippingAddress: {
        line1: string;
        line2?: string;
        city: string;
        state: string;
        pincode: string;
      };
      items: CheckoutItemInput[];
    };

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress?.pincode) {
      return NextResponse.json(
        { error: "Missing required customer or shipping details." },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    if (billingGstin && !isValidGSTIN(billingGstin)) {
      return NextResponse.json({ error: "Invalid Billing GSTIN format." }, { status: 400 });
    }

    // Recompute authoritative prices from live DB / catalog + live metal rates
    const [products, rates] = await Promise.all([getProducts(), getLiveMetalRates()]);

    let subtotal = 0;
    let gstAmount = 0;
    let totalAmount = 0;

    const verifiedItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new Error(`Product not found: ${item.productId}`);
      }
      const variant =
        product.variants.find((v) => v.id === item.variantId) ??
        product.variants[0] ??
        null;

      const qty = Math.max(1, Math.floor(Number(item.quantity) || 1));
      const breakup = calculatePriceBreakup(product, rates, variant);

      subtotal += breakup.subtotal * qty;
      gstAmount += breakup.gstAmount * qty;
      totalAmount += breakup.totalPrice * qty;

      return {
        product_id: product.id,
        variant_id: variant?.id ?? product.id,
        quantity: qty,
        unit_price: breakup.totalPrice,
        price_breakup_snapshot_json: breakup,
      };
    });

    // Enforce PAN compliance for orders above ₹2,00,000
    if (totalAmount > PAN_MANDATORY_THRESHOLD) {
      if (!panNumber || !isValidPAN(panNumber)) {
        return NextResponse.json(
          {
            error:
              "PAN card number is mandatory for jewellery orders exceeding ₹2,00,000.",
          },
          { status: 400 }
        );
      }
    }

    const orderNumber = `GS-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    let razorpayOrderId: string | null = null;
    let demoMode = false;

    if (razorpayKeyId && razorpayKeySecret) {
      const rzp = new Razorpay({
        key_id: razorpayKeyId,
        key_secret: razorpayKeySecret,
      });

      const rzpOrder = await rzp.orders.create({
        amount: Math.round(totalAmount * 100), // paise
        currency: "INR",
        receipt: orderNumber,
        notes: {
          customer_email: customerEmail,
          pan_verified: totalAmount > PAN_MANDATORY_THRESHOLD ? "yes" : "no",
        },
      });
      razorpayOrderId = rzpOrder.id;
    } else {
      demoMode = true;
      razorpayOrderId = `order_demo_${Date.now()}`;
    }

    // Persist pending order to Supabase if configured
    const adminSupabase = createAdminSupabase();
    if (adminSupabase) {
      const serverSupabase = await createServerSupabase();
      const authRes = serverSupabase ? await serverSupabase.auth.getUser() : null;
      const userId = authRes?.data?.user?.id ?? null;

      const { data: insertedOrder, error: orderErr } = await adminSupabase
        .from("orders")
        .insert({
          order_number: orderNumber,
          user_id: userId,
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          billing_gstin: billingGstin || null,
          pan_number: panNumber ? maskPAN(panNumber) : null,
          shipping_address_json: shippingAddress,
          subtotal,
          gst_amount: gstAmount,
          total_amount: totalAmount,
          razorpay_order_id: razorpayOrderId,
          payment_status: "pending",
          fulfillment_status: "confirmed",
        })
        .select("id")
        .single();

      if (orderErr) {
        return NextResponse.json(
          { error: `Failed to record order: ${orderErr.message}` },
          { status: 500 }
        );
      }

      if (insertedOrder?.id) {
        await adminSupabase.from("order_items").insert(
          verifiedItems.map((vi) => ({
            order_id: insertedOrder.id,
            ...vi,
          }))
        );
      }
    }

    return NextResponse.json({
      orderNumber,
      razorpayOrderId,
      razorpayKeyId: razorpayKeyId ?? null,
      totalAmount,
      subtotal,
      gstAmount,
      demoMode,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Order creation failed." },
      { status: 500 }
    );
  }
}
