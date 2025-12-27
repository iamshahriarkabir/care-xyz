import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // ✅ সঠিক পাথ (lib থেকে)
import { getDB } from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    // এডমিন চেক
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ message: "Forbidden Access! Admins Only." }, { status: 403 });
    }

    const db = await getDB();
    
    // সব বুকিং নিয়ে আসা
    const bookings = await db.collection("bookings")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(bookings);

  } catch (error) {
    console.error("Admin API Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}