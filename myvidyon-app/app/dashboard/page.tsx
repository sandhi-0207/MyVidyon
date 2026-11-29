"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [name, setName] = useState("");
  const [profileCompleted, setProfileCompleted] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem("studentName");

    if (storedName) {
      setName(storedName);
    }
  }, []);
  useEffect(() => {
  const storedName = localStorage.getItem("studentName");
  const storedCourse = localStorage.getItem("studentCourse");
  const storedCollege = localStorage.getItem("studentCollege");
  const storedPhone = localStorage.getItem("studentPhone");

  if (storedName) {
    setName(storedName);
  }

  if (storedCourse && storedCollege && storedPhone) {
    setProfileCompleted(true);
  }
}, []);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-8 flex items-center justify-between rounded-2xl bg-white p-6 shadow">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">
              MyVidyon Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
              Welcome to your student onboarding dashboard!
            </p>
          </div>

          <a
            href="/dashboard/profile"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            👤 Profile
          </a>
        </header>

        {/* Welcome Card */}
        <section className="mb-6 rounded-2xl bg-blue-600 p-6 text-white shadow">
          <h2 className="text-2xl font-semibold">
            Welcome, {name || "Student"}!
          </h2>

          <p className="mt-2">
            Manage your onboarding progress here.
          </p>
        </section>

        {/* Onboarding Status */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Onboarding Status
          </h2>

          <p className="mb-3 text-gray-700">
            Registration: Completed ✅
          </p>

          <p className="mb-3 text-gray-700">
  Profile: {profileCompleted ? "Completed ✅" : "Pending ⏳"}
</p>

          <p className="text-gray-700">
            Document Verification: Pending ⏳
          </p>
        </section>

        {/* Next Steps */}
        <section className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Next Steps
          </h2>

          <ul className="space-y-3 text-gray-700">
            <li>📝 Complete your student profile</li>
            <li>📄 Upload your documents</li>
            <li>🔍 Track your document verification</li>
          </ul>
        </section>

      </div>
    </main>
  );
}