import { getDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const db = await getDB();
    // ডাটাবেজের সাথে পিং (Ping) করে চেক করা হচ্ছে
    await db.command({ ping: 1 });

    return NextResponse.json({ 
      message: "Alhamdulillah! Database Connected Successfully!",
      status: "Green Signal 🟢"
    });
  } catch (error) {
    console.error("DB Error:", error);
    return NextResponse.json({ 
      message: "Connection Failed 🔴", 
      error: error.message 
    }, { status: 500 });
  }
}