import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("order_id");
  const amount = searchParams.get("amount");

  if (!orderId || !amount) {
    return NextResponse.json({ error: "Missing order_id or amount" }, { status: 400 });
  }

  const secret = process.env.ODLIX_SHARED_SECRET || "";
  const sig = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}:${amount}`)
    .digest("hex");

  const baseUrl = process.env.ODLIXWEB_CHECKOUT_URL || "http://localhost:3000/checkout";
  const checkoutUrl = `${baseUrl}?order_id=${encodeURIComponent(orderId)}&amount=${encodeURIComponent(amount)}&sig=${sig}`;

  return NextResponse.redirect(checkoutUrl);
}