import { NextResponse } from "next/server";
import { resolveShipping } from "@/lib/shipping";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const country = url.searchParams.get("country") || "ES";
  const province = url.searchParams.get("province") || "Madrid";
  const postalCode = url.searchParams.get("postalCode") || "28001";
  const subtotal = Number(url.searchParams.get("subtotal") || 0);

  const quote = await resolveShipping({ country, province, postalCode, subtotal });
  return NextResponse.json(quote);
}
