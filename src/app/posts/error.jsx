"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Posts page error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-red-500 mb-2">Oops!</h2>
        <p className="text-xl text-gray-600 mb-4">
          {error?.message || "Something went wrong"}
        </p>
        <button
          onClick={() => reset()}
          className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
