"use client";

import { useEffect, useState, React } from "react";
import Header from "./header.js";
import Products from "./product.js";

export default function App() {

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      {/* Product List */}
      <main className="p-6 max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Product Card */}
          <Products />
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 space-x-2">
          <button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
            1
          </button>
          <button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
            2
          </button>
          <button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
            3
          </button>
          <span className="px-3 py-1 text-gray-400">...</span>
          <button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
