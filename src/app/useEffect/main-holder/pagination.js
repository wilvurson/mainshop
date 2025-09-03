"use client";

export default function Pagination({
  currentPage,
  total,
  limit,
  onPageChange,
}) {
  const totalPages = Math.ceil(total / limit);

  const windowSize = 5;
  let start = Math.max(1, currentPage - Math.floor(windowSize / 2));
  let end = Math.min(totalPages, start + windowSize - 1);

  if (end - start < windowSize - 1) {
    start = Math.max(1, end - windowSize + 1);
  }

  const pages = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center mt-8 space-x-2">
      {/* Back button */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`px-3 py-1 rounded ${
          currentPage === 1
            ? "bg-white transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-300 border-1"
            : "bg-white transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-300 border-1 hover:bg-gray-300"
        }`}
      >
        ^
      </button>

      {/* Ellipsis before */}
      {start > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-3 py-1 bg-white transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-300 border-1 hover:bg-gray-300"
          >
            1
          </button>
          <span className="px-3 py-1 text-gray-400">...</span>
        </>
      )}

      {/* Page numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded ${
            currentPage === page
              ? "bg-black transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-600 border-1 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Ellipsis after */}
      {end < totalPages && (
        <>
          <span className="px-3 py-1 text-gray-400">...</span>
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-3 py-1 bg-white transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-300 border-1 hover:bg-gray-300"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next button */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`px-3 py-1 rounded ${
          currentPage === totalPages
            ? "bg-white transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-300 border-1 hover:bg-gray-300"
            : "bg-white transition-all delay-1 shadow-md hover:shadow-xl/20 rounded p-4 border-stone-300 border-1 hover:bg-gray-300"
        }`}
      >
        ^
      </button>
    </div>
  );
}
