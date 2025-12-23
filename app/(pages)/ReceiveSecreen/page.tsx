
"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SecondaryLink from "../../components/common/SecondaryLink";


export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <main className="w-full h-screen bg-black1 p-6">
        <div className="w-full container mx-auto flex-1 h-full">
          <div className="flex items-center justify-between gap-4">
            <Link href={'/'} className="w-6 h-6 flex items-center justify-center"><Image src={"/icons/cross-icon.svg"} width={14} height={14} alt="no-img" /></Link>
            <div className="flex-1 w-full">
              <h4 className="text-white1 font-medium text-base leading-5">Receive</h4>
            </div>
            <Link
              onClick={() => setIsOpen(!isOpen)}
              href={'/'} className="w-6 h-6 flex items-center justify-center"><Image src={"/icons/info-white.svg"} width={16} height={16} alt="no-img" /></Link>
          </div>
          <div className="h-[calc(100%_-_24px)] flex items-center flex-col justify-between">
            <div className="flex-1 w-full flex items-center justify-center">
              <div className="bg-gray2 rounded-xl p-2 max-w-[220px] w-full mx-auto">
                <div className="bg-gray3 rounded-lg p-5 flex items-center justify-center">
                  <Image src={"/images/qr-code.png"} width={164} height={164} alt="QR-CODE" />
                </div>
                <div className="px-3 py-2 mt-2">
                  <h4 className="text-white1 font-medium text-sm leading-[18px] mb-1">Main Wallet </h4>
                  <p className="text-gray1 font-medium text-xs leading-4">jxio....sjkh</p>
                </div>
              </div>
            </div>
            <div className="w-full">
              <p className="text-gray1 font-normal text-xs leading-4 text-center">This Address is for receiving Solana assets only</p>
              <div className="grid gap-4 grid-cols-2 mt-4">
                <Link href={'/'} className="flex items-center justify-center text-white1 font-semibold text-xs leading-4 gap-2 bg-gray2 rounded-full h-11"><Image src={"/icons/copy-white.svg"} width={16} height={16} alt="no-img" />Copy</Link>
                <Link href={'/'} className="flex items-center justify-center text-white1 font-semibold text-xs leading-4 gap-2 bg-gray2 rounded-full h-11"><Image src={"/icons/share-icon.svg"} width={16} height={16} alt="no-img" />Share</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className={`bg-black4 rounded-t-2xl px-6 pt-2 pb-6 fixed left-0  w-full ${
          isOpen ? "bottom-0 transition-all duration-500 ease-in-out" : "-bottom-full transition-all duration-500 ease-in-out"
        }`}>
        <div className="h-1 w-[100px] rounded-[10px] bg-gray5 mx-auto cursor-pointer"  onClick={() => setIsOpen(!isOpen)}></div>
        <div className="py-2 px-3 mt-4 mb-5">
          <h4 className="text-white1 font-semibold text-base leading-5 mb-4">Wallet Address</h4>
          <p className="font-medium text-xs leading-4 text-gray1">Use this address to receive SOL, Solana tokens, or collectibles from other wallets and exchanges. Sending non-solana assets will result in their permanent loss</p>
        </div>
        <SecondaryLink href="" >
          Got it
        </SecondaryLink>
      </div>
    </>
  );
}
