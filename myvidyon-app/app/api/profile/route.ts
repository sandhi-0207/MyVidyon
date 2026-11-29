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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const student = await db.collection("Students").findOne({ email });

    if (!student) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(student, { status: 200 });
  } catch (error) {
    console.error("Fetch Profile Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const { email, name, phone, course, college } = body;

    if (!email || !name || !phone || !course || !college) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const result = await db.collection("Students").updateOne(
      { email },
      {
        $set: {
          name,
          phone,
          course,
          college,
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Profile updated successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update Profile Error:", error);

    return NextResponse.json(
      { message: "Failed to update profile" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const result = await db.collection("Students").deleteOne({ email });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Student deleted successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete Profile Error:", error);

    return NextResponse.json(
      { message: "Failed to delete profile" },
      { status: 500 }
    );
  }
}