import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // ✅ সঠিক পাথ
import { getDB } from "@/lib/db";
import { ObjectId } from "mongodb";

export async function PATCH(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ message: "Forbidden Access" }, { status: 403 });
    }

    const body = await request.json();
    const { id, status } = body;

    const db = await getDB();

    const result = await db.collection("bookings").updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: status } }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({ message: "Update failed" }, { status: 404 });
    }

    return NextResponse.json({ message: "Status updated successfully" });

  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}