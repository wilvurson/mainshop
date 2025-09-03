"use client";

import { useState } from "react";
import Header from "./header";
import Products from "./product";
import AppSecond from "../main-holder/page"
import { useRouter } from "next/navigation";

export default function App() {
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const router = useRouter();

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <div className="flex h-200 mg-10">
          <div className="flex flex-col justify-center h-175 w-full mt-14 bg-gray-100">
            <div className="flex w-full justify-evenly">
              <div className="flex flex-col justify-center h-120 rounded-xl w-120 gap-y-5">
                <div className="text-5xl font-bold">
                  Discover Amazing Products
                </div>
                <div className="text-2xl text-stone-400">
                  Shop the latest trends and find the perfect items for your
                  lifestyle. Quality products at competitive prices.
                </div>
                <div className="flex gap-2">
                  <a
                    className="h-10 w-30 text-white rounded flex flex-col text-center justify-center bg-stone-800 hover:bg-stone-700 border-1 border-stone-500"
                    href="http://localhost:3000/useEffect/main-holder"
                  >
                    Shop Now.
                  </a>
                  <div className="h-10 w-30 text-stone-800 rounded flex flex-col text-center justify-center border-1 bg-white hover:bg-stone-100">
                    Learn More.
                  </div>
                </div>
              </div>
              <div className="flex bg-gray-200 h-120 rounded-xl w-120"></div>
            </div>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-gray-700 ml-10 mb-4 mt-15">
          Products
        </h2>

        <div className="flex justify-center gap-x-9 gap-y-5">
          <Products page={page} onTotalChange={setTotal} />
        </div>
      </main>
      <div className="w-full flex justify-center mt-10 mb-20">
        <a
          className="h-10 w-25 text-white rounded-xl flex flex-col text-center justify-center bg-stone-800"
          href="http://localhost:3000/useEffect/main-holder"
        >
          View All
        </a>
      </div>
      <br />
    </div>
  );
}
