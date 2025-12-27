import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function GET() {
  try {
    // ১. ট্রান্সপোর্টার সেটআপ
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // ২. মেইল পাঠানোর চেষ্টা (নিজের মেইলেই পাঠাবো)
    console.log("Attempting to send email to:", process.env.GMAIL_USER);
    
    await transporter.sendMail({
      from: `"Test Care" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER, // তোমার নিজের মেইলেই মেইল যাবে
      subject: "Test Email from Care.xyz",
      html: "<h1>It Works!</h1><p>If you see this, your email configuration is perfect.</p>",
    });

    console.log("Email sent successfully!");
    return NextResponse.json({ message: "Email Sent Successfully! Check Inbox." });

  } catch (error) {
    console.error("Email Error:", error); // এই এররটা টার্মিনালে দেখা যাবে
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}