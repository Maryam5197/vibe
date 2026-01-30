"use client";

import React, { useState } from "react";

const Page = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home");

  return (
    <main className="min-h-screen bg-gray-100 text-gray-800">

      {/* ===== Header ===== */}
      <header className="bg-slate-900 text-white px-8 py-4 flex items-center justify-between">

        {/* Left: Profile + Name */}
        <div className="flex items-center gap-4">
          <img
            src="/maryam.jpg"
            alt="maryam"
            className="w-12 h-12 rounded-full object-cover border-2 border-white"
          />
          <h1 className="text-2xl font-bold tracking-wide">
            Maryam Mumtaz | Portfolio
          </h1>
        </div>

        {/* Right: Navigation Links */}
        <nav className="flex gap-8 text-lg">
          <button
            onClick={() => setActivePage("home")}
            className={`hover:text-yellow-300 ${
              activePage === "home" ? "text-yellow-400 font-semibold" : ""
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setActivePage("about")}
            className={`hover:text-yellow-300 ${
              activePage === "about" ? "text-yellow-400 font-semibold" : ""
            }`}
          >
            About
          </button>

          <button
            onClick={() => setActivePage("contact")}
            className={`hover:text-yellow-300 ${
              activePage === "contact" ? "text-yellow-400 font-semibold" : ""
            }`}
          >
            Contact
          </button>
        </nav>
      </header>

      {/* ===== Content Area ===== */}
      <section className="p-12 bg-white min-h-[70vh]">

        {activePage === "home" && (
          <>
            <h2 className="text-3xl font-semibold mb-6">Welcome</h2>
            <img
              src="/maryam.jpg"
              alt="maryam"
              className="w-40 h-40 rounded-full object-cover border-4 border-slate-700 mb-6"
            />
            <p className="max-w-2xl text-lg">
              I am a passionate learner building modern and responsive web
              applications using <b>Next.js, TypeScript, and Tailwind CSS</b>.
            </p>
          </>
        )}

        {activePage === "about" && (
          <>
            <h2 className="text-3xl font-semibold mb-4">About Me</h2>
            <p className="max-w-2xl text-lg">
              My name is <b>Maryam Mumtaz</b>.  
              I focus on clean UI design, responsive layouts, and modern
              frontend development practices.
            </p>
          </>
        )}

        {activePage === "contact" && (
          <>
            <h2 className="text-3xl font-semibold mb-4">Contact</h2>
            <p className="text-lg">
              📧 maryam@example.com <br />
              📞 03485702148
            </p>
          </>
        )}

      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-slate-900 text-white text-center py-4">
        © 2026 Maryam Mumtaz — Professional Portfolio
      </footer>

    </main>
  );
};

export default Page;
