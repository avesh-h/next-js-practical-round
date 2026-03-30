"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const PostDescription = ({ post }) => {
  const router = useRouter();

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-800">404</h1>
          <p className="text-xl text-gray-600">Post Not Found</p>
          <Link
            href="/posts"
            className="mt-6 inline-block rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Back to posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 gap-2">
      <div className="w-fit bg-blue-500 text-white px-4 py-2 rounded-lg absolute top-4 left-4">
        <button
          className="cursor-pointer"
          onClick={() => router.back()}
        >
          <span>&larr;</span>
        </button>
      </div>
      <div className="max-w-xl w-full bg-white border border-gray-200 rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
          {post?.title}
        </h1>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
          {post?.body}
        </p>
      </div>
    </div>
  );
};

export default PostDescription;
