"use client"
import Image from "next/image";

const Cards = () => {
  return (
    <div class="flex flex-col justify-center w-100 h-60 bg-stone-300 rounded-xl">
      <div class="flex justify-between px-3">
        <div class="flex w-50 h-full bg-white rounded-full"></div>
        <div class="flex flex-col gap-5">
          <div class="w-40 h-10 bg-white rounded-xl text-center">garchig</div>
          <div class="w-40 h-20 bg-white rounded-xl text-center">tailbar</div>
          <div class="w-40 h-10 bg-white rounded-xl text-center">Read More...</div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div class="flex flex-col">
          <div class="flex fixed justify-between bg-stone-800 text-white h-10 w-full text-center px-10">
            <div class="flex flex-col justify-center w-10 h-10 bg-stone-400 rounded-xl"></div>
            <div class="flex gap-5">
              <div class="flex flex-col justify-center">home</div>
              <div class="flex flex-col justify-center">about</div>
              <div class="flex flex-col justify-center">contact</div>
            </div>
          </div>

        <div class="flex justify-center mt-15 gap-10 w-full flex-wrap px-7">
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
          <Cards/>
        </div>
      </div>
    </>
  );
}
