
"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  const [value, setValue] = useState("");

  return (
    <>
      <main className="w-full h-screen bg-black1 p-6">
        <div className="w-full container mx-auto flex-1 h-full">
          <div className="flex items-center justify-between gap-4">
            <Link href={'/'} className="w-6 h-6 flex items-center justify-center"><Image src={"/icons/back-arrow.svg"} width={16} height={16} alt="no-img" /></Link>
            <div className="flex-1 w-full">
              <h4 className="text-white1 font-medium text-base leading-5">Select Recipient</h4>
            </div>
            <Link
              href={'/'} className="w-6 h-6 flex items-center justify-center"><Image src={"/icons/ic-qr.svg"} width={24} height={24} alt="no-img" /></Link>
          </div>
          <div className="mt-6">
            <form className="flex items-center gap-5">
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="text-white placeholder:text-gray6 pr-20 font-normal text-xs leading-4 bg-black rounded-xl border border-solid border-gray2 px-3 h-12 w-full focus:outline-0 focus:ring-0"
                  placeholder="Select or paste address"
                />
                {value === "" && (
                  <Link
                    href={""}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-white1 font-semibold text-[10px] leading-3.5 rounded-[40px] bg-black3 h-[26px] w-[53px]"
                  >
                    Paste
                  </Link>
                )}
                {value !== "" && (
                  <button
                    type="button"
                    onClick={() => setValue("")}
                    className="cursor-pointer crose-btn absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center h-[26px] w-[26px]"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1.4 14L0 12.6L5.6 7L0 1.4L1.4 0L7 5.6L12.6 0L14 1.4L8.4 7L14 12.6L12.6 14L7 8.4L1.4 14Z"
                        fill="#777E90"
                      />
                    </svg>
                  </button>
                )}
              </div>
              {value !== "" && (
                <button
                  type="button"
                  onClick={() => setValue("")}
                  className="cursor-pointer flex items-center justify-center text-white1 text-[10px] leading-3.5 font-semibold"
                >
                  Cancel
                </button>
              )}
            </form>
            <div className="mt-5">
              <h5 className="text-gray1 font-semibold text-[10px] leading-3.5 uppercase">SEARCH RESULTS</h5>
              <div className="mt-5">
                <Link href={'/SendInputAmountSecreen'} className="flex items-center gap-5 ">
                  <span className="bg-gray7 w-12 h-12 flex items-center justify-center rounded-full">
                    <Image src={"/icons/wallet-icon.svg"} width={20} height={18} alt="no-img" />
                  </span>
                  <h4 className="text-white1 font-medium text-sm leading-[18px]">CV7B...Dozz</h4>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main >
    </>
  );
}
