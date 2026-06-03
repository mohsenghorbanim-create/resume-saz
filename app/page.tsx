"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [dark, setDark] = useState(false);

  return (
    <main
      className={`min-h-screen flex items-center justify-center p-6 transition-all duration-300 ${
        dark ? "bg-black text-white" : "bg-gray-100 text-black"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`max-w-2xl w-full rounded-2xl shadow-2xl p-8 text-center transition-all duration-300 ${
          dark ? "bg-gray-900" : "bg-white"
        }`}
      >
        {/* Toggle Theme */}
        <button
          onClick={() => setDark(!dark)}
          className={`mb-6 px-4 py-2 rounded-lg transition ${
            dark
              ? "bg-gray-700 text-white hover:bg-gray-600"
              : "bg-gray-200 text-black hover:bg-gray-300"
          }`}
        >
          {dark ? "☀️ حالت روشن" : "🌙 حالت تاریک"}
        </button>

        {/* Profile */}
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          src="https://i.pravatar.cc/150?img=12"
          className="w-28 h-28 mx-auto rounded-full border-4 border-purple-500 mb-4"
        />

        <h1 className="text-3xl font-bold">Mohsen</h1>

        <p className="text-gray-500 dark:text-gray-300 mt-1">
          Frontend Developer 🚀
        </p>

        <p className="mt-4 text-sm leading-6 opacity-80">
          من توسعه‌دهنده وب هستم و با Next.js و React سایت‌های مدرن و سریع می‌سازم.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6 mb-8">
          <a
            href="#"
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
          >
            دانلود CV
          </a>

          <a
            href="https://wa.me/989123456789"
            target="_blank"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
          >
            واتساپ
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-lg transition"
          >
            GitHub
          </a>
        </div>

        {/* Skills */}
        <div className="text-left mb-8">
          <h2 className="text-lg font-semibold mb-3">مهارت‌ها</h2>

          <div className="flex flex-wrap gap-2">
            {["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"].map(
              (skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1 }}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    dark
                      ? "bg-gray-700 text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {skill}
                </motion.span>
              )
            )}
          </div>
        </div>

        {/* Projects */}
        <div className="text-left">
          <h2 className="text-lg font-semibold mb-3">پروژه‌ها</h2>

          <div className="space-y-2">
            {["سایت رزومه‌ساز", "Todo App", "فروشگاهی ساده"].map((p) => (
              <motion.div
                key={p}
                whileHover={{ scale: 1.02 }}
                className={`p-3 rounded-lg transition ${
                  dark ? "bg-gray-800" : "bg-gray-100"
                }`}
              >
                {p}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </main>
  );
}
