import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request: Request) {
     console.log("POST documents API reached!");
  try {
    const formData = await request.formData();

    const email = formData.get("email") as string;
    const documentName = formData.get("documentName") as string;
    const file = formData.get("file") as File;

    if (!email || !documentName || !file) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: "Only PDF, JPG and PNG files are allowed." },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: "File size must be less than 5MB." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    console.log("MongoDB connected!");
    const db = client.db("MyVidyon");

    const student = await db.collection("Students").findOne({ email });

    if (!student) {
      return NextResponse.json(
        { message: "Student not found." },
        { status: 404 }
      );
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());

    const document = {
      email,
      documentName,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      fileData: fileBuffer,
      status: "Pending",
      uploadedAt: new Date(),
    };
    console.log("Trying to insert document..."); 
    const result = await db.collection("documents").insertOne(document);

console.log("Document inserted:", result.insertedId);

    return NextResponse.json(
      { message: "Document uploaded successfully!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Document upload error:", error);

    return NextResponse.json(
      { message: "Server error while uploading document." },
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
        { message: "Email is required." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const documents = await db
      .collection("documents")
      .find(
        { email },
        {
          projection: {
            fileData: 0,
          },
        }
      )
      .sort({ uploadedAt: -1 })
      .toArray();

    return NextResponse.json(documents);
  } catch (error) {
    console.error("Fetch documents error:", error);

    return NextResponse.json(
      { message: "Failed to fetch documents." },
      { status: 500 }
    );
  }
}