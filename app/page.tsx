"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [dark, setDark] = useState(false);

  return (
    <main
      className={
        dark
          ? "min-h-screen bg-black text-white flex items-center justify-center p-4 sm:p-6"
          : "min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6"
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={
          dark
            ? "bg-gray-900 shadow-xl rounded-2xl p-6 sm:p-8 max-w-xl w-full text-center"
            : "bg-white shadow-xl rounded-2xl p-6 sm:p-8 max-w-xl w-full text-center"
        }
      >
        {/* دکمه تم */}
        <button
          onClick={() => setDark(!dark)}
          className="mb-4 px-3 py-1 rounded-lg bg-gray-200 text-black"
        >
          تغییر تم 🌙
        </button>

        {/* پروفایل */}
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          src="https://i.pravatar.cc/150?img=12"
          className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 rounded-full"
        />

        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          Mohsen
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mb-4">
          Frontend Developer
        </p>

        <p className="text-sm sm:text-base leading-6 mb-6">
          من توسعه‌دهنده وب هستم که با React و Next.js سایت‌های مدرن و سریع می‌سازم.
        </p>

        {/* دکمه‌ها */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">

          <a className="bg-black text-white px-4 py-2 rounded-lg">
            دانلود CV
          </a>

          <a
            href="https://wa.me/989123456789"
            target="_blank"
            className="bg-green-500 text-white px-4 py-2 rounded-lg"
          >
            واتساپ
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            className="bg-gray-300 text-black px-4 py-2 rounded-lg"
          >
            GitHub
          </a>

        </div>

        {/* مهارت‌ها */}
        <div className="text-left mb-8">
          <h2 className="text-lg font-semibold mb-2">مهارت‌ها</h2>

          <div className="flex flex-wrap gap-2">
            {["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.1 }}
                className="bg-gray-200 text-black px-3 py-1 rounded-full"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

        {/* پروژه‌ها */}
        <div className="text-left">
          <h2 className="text-lg font-semibold mb-2">پروژه‌ها</h2>

          <div className="space-y-2">

            {["سایت رزومه‌ساز", "Todo App", "فروشگاهی ساده"].map((p) => (
              <motion.div
                key={p}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-100 text-black p-3 rounded-lg"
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
