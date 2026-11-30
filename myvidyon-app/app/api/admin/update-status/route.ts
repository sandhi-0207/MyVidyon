import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();

    if (!id || !["Verified", "Rejected"].includes(status)) {
      return NextResponse.json(
        { message: "Invalid document ID or status." },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid document ID." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const result = await db.collection("documents").updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: status } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { message: "Document not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: `Document ${status} successfully!`,
    });
  } catch (error) {
    console.error("Status update error:", error);

    return NextResponse.json(
      { message: "Failed to update document status." },
      { status: 500 }
    );
  }
}