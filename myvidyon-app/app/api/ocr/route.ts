import { NextResponse } from "next/server";
import { createWorker } from "tesseract.js";
import path from "path";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

export async function POST(req: Request) {
  let worker: any;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "No file uploaded" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const workerPath = path.resolve(
  process.cwd(),
  "..",
  "node_modules",
  "tesseract.js",
  "dist",
  "worker.min.js"
);

    // PDF handling
    if (file.type === "application/pdf") {
      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(buffer),
      }).promise;

      if (pdf.numPages > 5) {
        return NextResponse.json(
          { message: "PDF can contain a maximum of 5 pages." },
          { status: 400 }
        );
      }

      worker = await createWorker("eng", 1, {
        workerPath,
      });

      let extractedText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });

        const canvas = new OffscreenCanvas(
          viewport.width,
          viewport.height
        );

        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Canvas context unavailable");
        }

        await page.render({
          canvas: canvas as any,
          canvasContext: context as any,
          viewport,
        }).promise;

        const blob = await canvas.convertToBlob({
          type: "image/png",
        });

        const pageBuffer = Buffer.from(
          await blob.arrayBuffer()
        );

        const result = await worker.recognize(pageBuffer);

        extractedText += `\n--- Page ${i} ---\n`;
        extractedText += result.data.text;
      }

      return NextResponse.json({
        message: "PDF OCR successful",
        text: extractedText,
      });
    }

    // Image handling
    if (file.type.startsWith("image/")) {
      worker = await createWorker("eng", 1, {
        workerPath,
      });

      const result = await worker.recognize(buffer);

      return NextResponse.json({
        message: "OCR successful",
        text: result.data.text,
      });
    }

    return NextResponse.json(
      { message: "Please upload PDF, JPG or PNG." },
      { status: 400 }
    );
  } catch (error) {
    console.error("OCR Error:", error);

    return NextResponse.json(
      { message: "OCR extraction failed." },
      { status: 500 }
    );
  } finally {
    if (worker) {
      await worker.terminate();
    }
  }
}