import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // সঠিক পাথ
import { getDB } from "@/lib/db";
import { ObjectId } from "mongodb";

export async function PATCH(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { bookingId } = await request.json();
    const db = await getDB();

    await db.collection("bookings").updateOne(
      { _id: new ObjectId(bookingId) },
      { $set: { status: "Cancelled" } }
    );

    return NextResponse.json({ message: "Booking Cancelled" });
  } catch (error) {
    return NextResponse.json({ message: "Error cancelling booking" }, { status: 500 });
  }
}