"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-red-500 mb-4">500</h1>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Something went wrong!
            </h2>
            <p className="text-gray-600 mb-6">
              {error?.message || "An unexpected error occurred"}
            </p>
            <button
              onClick={() => reset()}
              className="rounded bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Reload Page
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
