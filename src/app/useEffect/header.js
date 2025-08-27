"use client"

import { useEffect, useState, React } from "react";

export default function Header() {
    return (
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <div className="flex gap-5">
            <h1 className="text-2xl font-bold text-gray-800">MyShop</h1>
            <input placeholder="search..." className="h-8 rounded-xl bg-stone-200 border-2 border-stone-300"></input>
        </div>
        <div className="relative">
            <button className="text-gray-600 hover:text-gray-800">🛒 Cart</button>
        </div>
      </header>
    );
}