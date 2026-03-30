"use client";

import { useState } from "react";
import Card from "../Card";
import CustomPagination from "../CustomPagination";
import { PAGE_LIMIT } from "@/utils/index";
import Link from "next/link";

const PostList = ({ initialPosts }) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (!initialPosts || initialPosts.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <div className="text-center">
          <p className="text-xl text-gray-600">No posts found</p>
          <Link
            href="/"
            className="mt-6 inline-block rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Go to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {initialPosts
          .slice(
            currentPage > 1 ? (currentPage - 1) * PAGE_LIMIT : 0,
            currentPage * PAGE_LIMIT,
          )
          .map((post) => (
            <Card key={post.id} data={post} />
          ))}
      </div>

      <CustomPagination
        totalPage={initialPosts?.length || 0}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default PostList;
