"use client"

import { useState, React, useEffect } from "react";

fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    for (const product of data.product) {
        <div className="bg-white shadow rounded p-4">
          <img
            src="product.thumbnail"
            alt="Product"
            className="w-full h-40 object-cover rounded mb-4"
          />
          <h3 className="text-lg font-medium text-gray-800">{product.title}</h3>
          <p className="text-gray-500 text-sm">Short product description.</p>
          <p className="text-blue-600 font-bold mt-2">$29.99</p>
          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Add to Cart
          </button>
        </div>;
    }
  });

export default function Products() {
    return (
      <div className="bg-white shadow rounded p-4">
        <img
          src="produnct.thumbnail"
          alt="Product"
          className="w-full h-40 object-cover rounded mb-4"
        />
        <h3 className="text-lg font-medium text-gray-800">name</h3>
        <p className="text-gray-500 text-sm">Short product description.</p>
        <p className="text-blue-600 font-bold mt-2">$29.99</p>
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Add to Cart
        </button>
      </div>
    );
}