"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [college, setCollege] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setName(localStorage.getItem("studentName") || "");
    setEmail(localStorage.getItem("studentEmail") || "");
    setCourse(localStorage.getItem("studentCourse") || "");
    setCollege(localStorage.getItem("studentCollege") || "");
    setPhone(localStorage.getItem("studentPhone") || "");
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();

    if (!course || !college || !phone) {
      setMessage("Please fill in all profile details.");
      return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentCourse", course);
    localStorage.setItem("studentCollege", college);
    localStorage.setItem("studentPhone", phone);

    setMessage("Profile saved successfully!");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <header className="mb-6 rounded-2xl bg-white p-6 shadow">
          <h1 className="text-3xl font-bold text-blue-700">
            Student Profile
          </h1>

          <p className="mt-2 text-gray-600">
            Complete your personal and academic details.
          </p>
        </header>

        {/* Profile Form */}
        <section className="rounded-2xl bg-white p-6 shadow">
          <form onSubmit={handleSave} className="space-y-5">

            {/* Name */}
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Student Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:border-blue-500"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:border-blue-500"
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:border-blue-500"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Course */}
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Course
              </label>

              <input
                type="text"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:border-blue-500"
                placeholder="Enter your course"
              />
            </div>

            {/* College */}
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                College Name
              </label>

              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:border-blue-500"
                placeholder="Enter your college name"
              />
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Save Profile
            </button>

          </form>

          {message && (
            <p className="mt-4 text-center font-medium text-blue-700">
              {message}
            </p>
          )}
        </section>

        {/* Back to Dashboard */}
        <div className="mt-6 text-center">
          <a
            href="/dashboard"
            className="font-medium text-blue-600 hover:underline"
          >
            ← Back to Dashboard
          </a>
        </div>

      </div>
    </main>
  );
}