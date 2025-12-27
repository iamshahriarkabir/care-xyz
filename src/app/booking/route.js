import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // ✅ সঠিক পাথ (lib থেকে)
import { getDB } from "@/lib/db";
import { sendInvoiceEmail } from "@/lib/email"; // ✅ ইমেইল ফাংশন ইমপোর্ট

export async function POST(request) {
  try {
    // ১. চেক করা ইউজার লগইন আছে কিনা
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // ২. ডাটা ধরা
    const body = await request.json();
    const { serviceId, serviceName, date, duration, totalCost, location, address } = body;

    // ৩. ডাটাবেজ কানেকশন
    const db = await getDB();
    
    // ৪. বুকিং অবজেক্ট তৈরি
    const newBooking = {
      userId: session.user.id,
      userEmail: session.user.email,
      userName: session.user.name,
      serviceId,
      serviceName,
      date: new Date(date),
      duration: parseInt(duration),
      totalCost: parseInt(totalCost),
      location, // { division, district, area }
      address,  // house no, road no
      status: "Pending",
      paymentStatus: "Pending",
      createdAt: new Date(),
    };

    // ৫. ডাটাবেজে সেভ করা
    const result = await db.collection("bookings").insertOne(newBooking);

    // ✅ ৬. ইমেইল পাঠানো (Email Invoice)
    // আমরা try-catch দিয়েছি যাতে ইমেইল ফেইল করলেও বুকিং এরর না দেখায়
    try {
      await sendInvoiceEmail({
        to: session.user.email,
        userName: session.user.name,
        serviceName: serviceName,
        cost: totalCost,
        date: date,
        bookingId: result.insertedId.toString(),
      });
      console.log("Invoice email sent successfully");
    } catch (emailError) {
      console.error("Failed to send email:", emailError);
      // ইমেইল না গেলেও সমস্যা নেই, বুকিং হয়ে যাবে
    }

    return NextResponse.json(
      { message: "Booking placed successfully", bookingId: result.insertedId },
      { status: 201 }
    );

  } catch (error) {
    console.error("Booking Error:", error);
    return NextResponse.json({ message: "Failed to place booking" }, { status: 500 });
  }
}