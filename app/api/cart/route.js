// app/api/cart/route.js
import { NextResponse } from "next/server";

let serverCart = []; // in-memory simple demo (not persisted between restarts)

export async function GET() {
  return NextResponse.json(serverCart);
}

export async function POST(request) {
  try {
    const item = await request.json();
    serverCart.push(item);
    return NextResponse.json({ ok: true, item });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 400 });
  }
}
