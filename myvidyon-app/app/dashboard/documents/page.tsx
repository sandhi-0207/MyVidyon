"use client";

import { useState } from "react";

export default function DocumentsPage() {
  const [documentName, setDocumentName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [ocrLoading, setOcrLoading] = useState(false);
  const [extractedText, setExtractedText] = useState("");

  // Browser-side OCR
  const handleOCR = async () => {
    if (!file) {
      setMessage("Please select a file first.");
      return;
    }

    setOcrLoading(true);
    setMessage("");
    setExtractedText("");

    let worker: any;

    try {
      const { createWorker } = await import("tesseract.js");

      worker = await createWorker("eng");

      let text = "";

      // PDF processing
      if (file.type === "application/pdf") {
        const pdfjsLib = await import(
          "pdfjs-dist/legacy/build/pdf.mjs"
        );

        pdfjsLib.GlobalWorkerOptions.workerSrc =
          `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

        const pdf = await pdfjsLib.getDocument({
          data: new Uint8Array(await file.arrayBuffer()),
        }).promise;

        if (pdf.numPages > 5) {
          throw new Error("PDF maximum 5 pages allowed for OCR.");
        }

        for (let i = 1; i <= pdf.numPages; i++) {
          setMessage(`Processing PDF page ${i} of ${pdf.numPages}...`);

          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;

          const context = canvas.getContext("2d");

          if (!context) {
            throw new Error("Canvas not available.");
          }

          await page.render({
            canvas,
            canvasContext: context as any,
            viewport,
          }).promise;

          const result = await worker.recognize(canvas);

          text += `\n--- Page ${i} ---\n`;
          text += result.data.text;
        }
      } else if (file.type.startsWith("image/")) {
        // JPG / PNG processing
        const result = await worker.recognize(file);
        text = result.data.text;
      } else {
        throw new Error("Only PDF, JPG and PNG files are supported.");
      }

      setExtractedText(text);
      setMessage("Text extracted successfully!");
    } catch (error) {
      console.error("OCR Error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "OCR extraction failed."
      );
    } finally {
      if (worker) {
        await worker.terminate();
      }

      setOcrLoading(false);
    }
  };

  // Document Upload
  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!documentName || !file) {
      setMessage("Please select a document and file.");
      return;
    }

    const email = localStorage.getItem("studentEmail");

    if (!email) {
      setMessage("Student email not found. Please login again.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("email", email);
      formData.append("documentName", documentName);
      formData.append("file", file);

      const response = await fetch("/api/documents", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Upload failed.");
      }

      setMessage("Document uploaded successfully! Status: Pending");
      setDocumentName("");
      setFile(null);
      setExtractedText("");

      const fileInput = document.getElementById(
        "documentFile"
      ) as HTMLInputElement;

      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-md">
        <h1 className="mb-2 text-3xl font-bold text-blue-600">
          Document Verification
        </h1>

        <p className="mb-6 text-gray-600">
          Upload your documents for student onboarding verification.
        </p>

        <form onSubmit={handleUpload} className="space-y-5">
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Document Type
            </label>

            <select
              value={documentName}
              onChange={(e) => setDocumentName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select document type</option>
              <option value="Aadhaar Card">Aadhaar Card</option>
              <option value="College ID">College ID</option>
              <option value="Bonafide Certificate">
                Bonafide Certificate
              </option>
              <option value="Marksheet">Marksheet</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Select File
            </label>

            <input
              id="documentFile"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                setFile(e.target.files?.[0] || null);
                setExtractedText("");
                setMessage("");
              }}
              className="w-full rounded-lg border border-gray-300 p-3"
            />

            <p className="mt-2 text-sm text-gray-500">
              Accepted formats: PDF, JPG, JPEG, PNG. Maximum size: 5MB.
            </p>
          </div>

          {/* OCR Button */}
          <button
            type="button"
            onClick={handleOCR}
            disabled={ocrLoading || !file}
            className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {ocrLoading
              ? "Extracting Text..."
              : "🤖 Extract Text using OCR"}
          </button>

          {/* Extracted Text */}
          {extractedText && (
            <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
              <h2 className="mb-3 font-bold text-purple-700">
                OCR Extracted Text
              </h2>

              <pre className="whitespace-pre-wrap break-words text-sm text-gray-800">
                {extractedText}
              </pre>
            </div>
          )}

          {/* Upload Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {loading ? "Uploading..." : "Upload Document"}
          </button>
        </form>

        {message && (
          <p className="mt-4 rounded-lg bg-blue-50 p-3 text-blue-700">
            {message}
          </p>
        )}

        <a
          href="/dashboard"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </a>
      </div>
    </main>
  );
}