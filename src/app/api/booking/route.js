import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; 
import { getDB } from "@/lib/db";
import nodemailer from "nodemailer"; // সরাসরি এখানেই nodemailer ব্যবহার করছি, যাতে কোনো ভুল না হয়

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

    // ৩. ডাটাবেজে সেভ করা
    const db = await getDB();
    
    const newBooking = {
      userId: session.user.id,
      userEmail: session.user.email,
      userName: session.user.name,
      serviceId,
      serviceName,
      date: new Date(date),
      duration: parseInt(duration),
      totalCost: parseInt(totalCost),
      location,
      address,
      status: "Pending",
      paymentStatus: "Pending",
      createdAt: new Date(),
    };

    const result = await db.collection("bookings").insertOne(newBooking);

    // ৪. ইমেইল পাঠানো (সরাসরি এবং Await সহ)
    console.log("Sending email to:", session.user.email); // টার্মিনালে চেক করবে ইমেইল ঠিক আছে কিনা

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });

      const mailOptions = {
        from: `"Care.xyz Support" <${process.env.GMAIL_USER}>`,
        to: session.user.email, // যে ইউজার লগইন আছে তার ইমেইলে যাবে
        subject: `Booking Confirmed: ${serviceName}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
            <h2 style="color: #2563EB;">Booking Received</h2>
            <p>Hello <strong>${session.user.name}</strong>,</p>
            <p>Your booking for <strong>${serviceName}</strong> has been placed successfully.</p>
            <p><strong>Total Cost:</strong> ৳ ${totalCost}</p>
            <p><strong>Date:</strong> ${new Date(date).toDateString()}</p>
            <p>We will contact you shortly.</p>
            <br/>
            <p>Thanks,<br/>Care.xyz Team</p>
          </div>
        `,
      };

      // এখানে await ব্যবহার করায় ইমেইল না যাওয়া পর্যন্ত কোড সামনে যাবে না
      await transporter.sendMail(mailOptions);
      console.log("✅ Email sent successfully via Booking API");

    } catch (emailError) {
      console.error("❌ Email sending failed:", emailError);
      // ইমেইল ফেইল করলেও আমরা ইউজারকে আটকাবো না, বুকিং হয়ে গেছে
    }

    return NextResponse.json(
      { message: "Booking placed successfully", bookingId: result.insertedId },
      { status: 201 }
    );

  } catch (error) {
    console.error("Booking API Error:", error);
    return NextResponse.json({ message: "Failed to place booking" }, { status: 500 });
  }
}