import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    // ১. ফর্ম থেকে ডাটা ধরা
    const body = await request.json();
    const { name, email, phone, nid, password } = body;

    // ২. সব ফিল্ড আছে কিনা চেক করা
    if (!name || !email || !phone || !nid || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const db = await getDB();

    // ৩. ইউজার আগে থেকেই আছে কিনা চেক করা
    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists with this email" },
        { status: 409 }
      );
    }

    // ৪. পাসওয়ার্ড এনক্রিপ্ট (Hash) করা
    const hashedPassword = await bcrypt.hash(password, 10);

    // ৫. ডাটাবেজে সেভ করা
    const newUser = {
      name,
      email,
      phone,
      nid,
      password: hashedPassword,
      role: "user", // ডিফল্ট রোল
      createdAt: new Date(),
    };

    await db.collection("users").insertOne(newUser);

    return NextResponse.json(
      { message: "User registered successfully" },
      { status: 201 }
    );

  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}