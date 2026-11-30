"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Document = {
  _id: string;
  email: string;
  documentName: string;
  fileName: string;
  status: string;
  uploadedAt: string;
};

export default function AdminDashboard() {
  const router = useRouter();

  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
      router.push("/admin-login");
      return;
    }

    setAuthorized(true);
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await fetch("/api/admin/documents");
      const data = await response.json();

      if (response.ok) {
        setDocuments(data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch("/api/admin/update-status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchDocuments();
      } else {
        alert(data.message || "Status update failed.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Something went wrong.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminLoggedIn");
    router.push("/admin-login");
  };

  if (!authorized || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-lg font-semibold text-gray-700">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Admin Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Documents Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-md">
          <table className="w-full min-w-[1100px] border-collapse text-left">
            
            {/* Table Header */}
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-5 py-4">Student Email</th>
                <th className="px-5 py-4">Document</th>
                <th className="px-5 py-4">File Name</th>
                <th className="px-5 py-4 text-center">View</th>
                <th className="px-5 py-4">Upload Date</th>
                <th className="px-5 py-4 text-center">Status</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-gray-200">
              {documents.map((doc) => (
                <tr
                  key={doc._id}
                  className="transition hover:bg-gray-50"
                >
                  {/* Student Email */}
                  <td className="px-5 py-4 whitespace-nowrap">
                    {doc.email}
                  </td>

                  {/* Document Name */}
                  <td className="px-5 py-4">
                    {doc.documentName}
                  </td>

                  {/* File Name */}
                  <td className="px-5 py-4 whitespace-nowrap">
                    {doc.fileName}
                  </td>

                  {/* View Document */}
                  <td className="px-5 py-4 text-center">
                    <a
                      href={`/api/admin/view-document?id=${encodeURIComponent(doc._id)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 font-semibold whitespace-nowrap text-white transition hover:bg-blue-700"
                    >
                      View Document
                    </a>
                  </td>

                  {/* Upload Date */}
                  <td className="px-5 py-4 whitespace-nowrap">
                    {new Date(doc.uploadedAt).toLocaleDateString("en-GB")}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap ${
                        doc.status === "Verified"
                          ? "bg-green-100 text-green-700"
                          : doc.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {doc.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    {doc.status === "Pending" ? (
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() =>
                            updateStatus(doc._id, "Verified")
                          }
                          className="rounded-md bg-green-600 px-4 py-2 font-semibold text-white transition hover:bg-green-700"
                        >
                          Verify
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(doc._id, "Rejected")
                          }
                          className="rounded-md bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="font-medium text-gray-500">
                        Completed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {documents.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No documents uploaded yet.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}