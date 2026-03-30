"use client";

import React from "react";
import { useRouter } from "next/navigation";

const Card = ({ data }) => {
  const router = useRouter();
  const handleNavigation = () => {
    router.push(`/posts/${data?.id}`);
  };
  return (
    <div
      className="flex flex-col justify-between bg-gray-50 shadow-md rounded-lg p-4 border border-gray-200 hover:shadow-lg transform transition duration-300 hover:scale-101 cursor-pointer"
      onClick={handleNavigation}
    >
      <div className="max-w-md">
        {/* <p className="text-sm text-gray-500">User ID: {data.userId}</p> */}
        <p className="text-sm text-gray-500 mb-2">Post No: {data.id}</p>

        <h2 className="text-lg font-semibold mb-2">{data.title}</h2>

        <p
          className="text-gray-700 text-sm whitespace-pre-line mb-4"
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {data.body}
        </p>
      </div>
      <div className="mt-2">
        <button
          className="text-blue-500 cursor-pointer"
          onClick={handleNavigation}
        >
          Read More <span>&rarr;</span>
        </button>
      </div>
    </div>
  );
};

export default Card;
