import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const documents = await db
      .collection("documents")
      .find({}, { projection: { fileData: 0 } })
      .sort({ uploadedAt: -1 })
      .toArray();

    const formattedDocuments = documents.map((doc) => ({
      ...doc,
      _id: doc._id.toString(),
    }));

    return NextResponse.json(formattedDocuments);
  } catch (error) {
    console.error("Admin documents fetch error:", error);

    return NextResponse.json(
      { message: "Failed to fetch documents." },
      { status: 500 }
    );
  }
}