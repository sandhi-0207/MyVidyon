"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! 👋 Welcome to MyVidyon Assistant. You can ask me about document uploads, verification and onboarding.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Basic Question Answer System
  const getBotResponse = (question: string) => {
    const q = question.toLowerCase();

    if (
      q.includes("upload") ||
      q.includes("submit") ||
      q.includes("document upload")
    ) {
      return "To upload your documents, follow these steps:\n\n1. Login to your MyVidyon account.\n2. Open the Documents page.\n3. Select the document type.\n4. Choose your PDF, JPG or PNG file.\n5. Click 'Extract Text using OCR' if you want to extract the text.\n6. Click 'Upload Document' to submit it.\n\nYour document will be submitted for verification.";
    }

    if (
      q.includes("verification") &&
      (q.includes("what") || q.includes("meaning") || q.includes("process"))
    ) {
      return "Document verification is the process of checking whether the documents submitted by a student are valid and correct. In MyVidyon, the admin reviews the uploaded documents and marks them as Verified or Rejected.";
    }

    if (
      q.includes("status") ||
      q.includes("track") ||
      q.includes("tracking")
    ) {
      return "You can check your document verification status through your MyVidyon Dashboard or Tracking page. Your documents may show Pending, Verified or Rejected. Pending means the admin has not completed the review yet.";
    }

    if (
      q.includes("required") ||
      q.includes("which documents") ||
      q.includes("documents needed") ||
      q.includes("onboarding documents")
    ) {
      return "The common documents required for student onboarding are:\n\n• Aadhaar Card\n• College ID\n• Bonafide Certificate\n• Marksheet\n\nYou can upload these documents through the MyVidyon Documents page.";
    }

    if (
      q.includes("hello") ||
      q.includes("hi") ||
      q.includes("hey")
    ) {
      return "Hello! 👋 How can I help you with student onboarding or document verification today?";
    }

    if (
      q.includes("thank")
    ) {
      return "You're welcome! 😊 Feel free to ask me any questions about MyVidyon.";
    }

    return "Sorry, I can currently answer basic questions about document uploading, verification, tracking and onboarding requirements. Please ask me about one of these topics. 😊";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: input,
    };

    const answer = getBotResponse(input);

    setMessages((prev) => [
      ...prev,
      userMessage,
      {
        role: "assistant",
        text: answer,
      },
    ]);

    setInput("");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto flex max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-lg">

        {/* Header */}
        <div className="bg-blue-600 p-6 text-white">
          <h1 className="text-2xl font-bold">
            🤖 MyVidyon AI Assistant
          </h1>

          <p className="mt-1 text-sm text-blue-100">
            Ask questions about student onboarding and document verification.
          </p>
        </div>

        {/* Messages */}
        <div className="flex min-h-[400px] flex-col gap-4 overflow-y-auto bg-slate-50 p-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`max-w-[80%] rounded-xl p-4 ${
                message.role === "user"
                  ? "ml-auto bg-blue-600 text-white"
                  : "mr-auto border bg-white text-gray-800"
              }`}
            >
              <p className="whitespace-pre-wrap">
                {message.text}
              </p>
            </div>
          ))}

          {loading && (
            <div className="mr-auto rounded-xl border bg-white p-4 text-gray-500">
              Assistant is typing...
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-3 border-t bg-white p-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Ask your question..."
            className="flex-1 rounded-lg border p-3 text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-400"
          >
            Send
          </button>
        </div>

        {/* Back */}
        <div className="border-t p-4">
          <a
            href="/dashboard"
            className="text-blue-600 hover:underline"
          >
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </main>
  );
}