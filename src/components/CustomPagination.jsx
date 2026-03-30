"use client";

import { PAGE_LIMIT } from "../utils/index";

// edge case one  prev - show only when the current page > 1
// edge case two  next - show only when the current page < total pages
// Add minor highlight for the current active page.

const CustomPagination = ({ totalPage, currentPage, setCurrentPage }) => {
  return (
    <div className="flex md:gap-3 gap-1 w-full justify-center my-4">
      {currentPage > 1 && (
        <button
          className="cursor-pointer"
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {[...Array(Math.ceil(totalPage / PAGE_LIMIT))].map((_, i) => (
        <button
          className="cursor-pointer"
          key={i}
          onClick={() => setCurrentPage(i + 1)}
          style={{
            backgroundColor: currentPage === i + 1 ? "black" : "white",
            color: currentPage === i + 1 ? "white" : "black",
            padding: "5px 10px",
            borderRadius: "20px",
          }}
        >
          {i + 1}
        </button>
      ))}
      {currentPage !== Math.ceil(totalPage / PAGE_LIMIT) && (
        <button
          className="cursor-pointer"
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default CustomPagination;
