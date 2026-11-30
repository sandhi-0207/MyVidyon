"use client";

import { useEffect, useState } from "react";

type Document = {
  _id: string;
  documentName: string;
  fileName: string;
  status: string;
  uploadedAt: string;
};

export default function TrackingPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("studentEmail");

    if (!email) {
      setError("Student email not found. Please login again.");
      setLoading(false);
      return;
    }

    const fetchDocuments = async () => {
      try {
        const response = await fetch(
          `/api/documents?email=${encodeURIComponent(email)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch documents.");
        }

        const data = await response.json();
        setDocuments(data);
      } catch {
        setError("Unable to load document tracking details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "verified":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 rounded-2xl bg-white p-6 shadow">
          <h1 className="text-3xl font-bold text-blue-700">
            Document Verification Tracking
          </h1>
          <p className="mt-2 text-gray-600">
            Track the verification status of your uploaded documents.
          </p>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-6 text-xl font-bold text-gray-800">
            My Uploaded Documents
          </h2>

          {loading && (
            <p className="text-gray-600">Loading documents...</p>
          )}

          {error && (
            <p className="rounded-lg bg-red-100 p-4 text-red-700">
              {error}
            </p>
          )}

          {!loading && !error && documents.length === 0 && (
            <p className="rounded-lg bg-blue-50 p-4 text-blue-700">
              No documents uploaded yet.
            </p>
          )}

          {!loading && !error && documents.length > 0 && (
            <div className="space-y-4">
              {documents.map((doc) => (
                <div
                  key={doc._id}
                  className="rounded-xl border border-gray-200 p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {doc.documentName}
                      </h3>

                      <p className="mt-1 break-all text-sm text-gray-500">
                        {doc.fileName}
                      </p>

                      <p className="mt-2 text-sm text-gray-600">
                        Uploaded:{" "}
                        {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div>
                      <span
                        className={`inline-block rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(doc.status)}`}
                      >
                        {doc.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <a
          href="/dashboard"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          ← Back to Dashboard
        </a>
      </div>
    </main>
  );
}