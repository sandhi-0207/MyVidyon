import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid document ID." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("MyVidyon");

    const document = await db.collection("documents").findOne({
      _id: new ObjectId(id),
    });

    if (!document || !document.fileData) {
      return NextResponse.json(
        { message: "Document not found." },
        { status: 404 }
      );
    }

    const fileData = document.fileData;

    let fileBuffer: Buffer;

    if (Buffer.isBuffer(fileData)) {
      fileBuffer = fileData;
    } else if (fileData.buffer) {
      fileBuffer = Buffer.from(fileData.buffer);
    } else {
      fileBuffer = Buffer.from(fileData);
    }

    const fileType = document.fileType || "application/pdf";

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        "Content-Type": fileType,
        "Content-Disposition": `inline; filename="${document.fileName || "document.pdf"}"`,
        "Content-Length": fileBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("View document error:", error);

    return NextResponse.json(
      { message: "Failed to view document." },
      { status: 500 }
    );
  }
}