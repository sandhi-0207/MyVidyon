import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, course, college } = body;

    if (!name || !email || !phone || !course || !college) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;

    const db = client.db("MyVidyon");

    const result = await db.collection("Students").updateOne(
      { email: email },
      {
        $set: {
          name,
          email,
          phone,
          course,
          college,
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      message: "Profile saved successfully!",
      result,
    });
  } catch (error) {
    console.error("Profile API Error:", error);

    return NextResponse.json(
      { message: "Failed to save profile" },
      { status: 500 }
    );
  }
}