"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BottomNavbar from "../../components/BottomNavbar";
import AreaChartCustom from "../../components/AreaChartCustom";

export default function Home() {
  const [showMore, setShowMore] = useState(false);

  return (
    <main className="w-full h-[calc(100vh_-_72px)] overflow-y-auto bg-black1 p-6">
      <div className="">
        <div className="w-full container mx-auto">
          <div className="flex items-center justify-between">
            <Link href={'/'} className="w-6 h-6 flex items-center justify-center">
              <Image src={"/icons/back-arrow.svg"} width={16} height={16} alt="no-img" />
            </Link>
            <div className="">
              <h1 className="text-center text-white1 font-medium text-base leading-5">Solana</h1>
            </div>
            <Link href={'/SingleTokenSave'} className="w-6 h-6 flex items-center justify-center">
              <Image src={"/icons/save-icon.svg"} width={13} height={18} alt="no-img" />
            </Link>
          </div>
          <div className="pt-5">
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center border border-solid border-black3 bg-black rounded-full w-10 h-10">
                <Image src={"/icons/sol-icon2.svg"} width={20} height={18} alt="no-img" />
              </span>
              <div className="flex-1 w-full">
                <h4 className="text-white1 font-medium text-sm leading-[18px] mb-[5px]">$186.31</h4>
                <p className="text-green font-medium text-[10px] leading-3.5 flex items-center gap-2">
                  <Image src={"/icons/price-arrow.svg"} width={7} height={7} alt="no-img" />3.46%
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-solid border-blue1 pb-4 -mx-6">
          <div className="mt-[63px]">
            <AreaChartCustom />
          </div>
          <div className="w-full container mx-auto"> 
            <div className="flex items-center justify-center gap-8 mt-5">
              <div className="">
                <span className="block text-gray1 font-poppins font-medium text-[8px] mb-1 leading-[10px]">Market cap</span>
                <h4 className="text-white1 font-medium text-[10px] leading-3.5">$99.78B</h4>
              </div>
              <div className="">
                <span className="block text-gray1 font-poppins font-medium text-[8px] mb-1 leading-[10px]">Volume 24h</span>
                <h4 className="text-white1 font-medium text-[10px] leading-3.5 flex items-center gap-2">
                  $99.78B <span className="flex items-center text-green">+3.46%</span>
                </h4>
              </div>
              <div className="">
                <span className="block text-gray1 font-poppins font-medium text-[8px] mb-1 leading-[10px]">Liquidity</span>
                <h4 className="text-white1 font-medium text-[10px] leading-3.5">$27.2B</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="py-5">
          <div className="w-full container mx-auto">
            <div className="px-3">
              <ul className="grid grid-cols-4 gap-4">
                <li>
                  <Link href={'/'} className="bg-black3 rounded-[21.6px] p-[17px] flex items-center justify-center flex-col text-white1 font-medium text-[9px] leading-[12.6px] gap-1">
                    <span className="flex items-center justify-center w-3.5 h-3.5">
                      <Image src={"/icons/receive-icon.svg"} width={6} height={6} alt="no-img" />
                    </span>
                    Receive
                  </Link>
                </li>
                <li>
                  <Link href={'/'} className="bg-black3 rounded-[21.6px] p-[17px] flex items-center justify-center flex-col text-white1 font-medium text-[9px] leading-[12.6px] gap-1">
                    <span className="flex items-center justify-center w-3.5 h-3.5">
                      <Image src={"/icons/swap2-icon.svg"} width={7} height={8} alt="no-img" />
                    </span>
                    Swap
                  </Link>
                </li>
                <li>
                  <Link href={'/'} className="bg-black3 rounded-[21.6px] p-[17px] flex items-center justify-center flex-col text-white1 font-medium text-[9px] leading-[12.6px] gap-1">
                    <span className="flex items-center justify-center w-3.5 h-3.5">
                      <Image src={"/icons/doller-icon.svg"} width={6} height={10} alt="no-img" />
                    </span>
                    Buy
                  </Link>
                </li>
                <li>
                  <Link href={'/'} className="bg-black3 rounded-[21.6px] p-[17px] flex items-center justify-center flex-col text-white1 font-medium text-[9px] leading-[12.6px] gap-1">
                    <span className="flex items-center justify-center w-3.5 h-3.5">
                      <Image src={"/icons/send-icon.svg"} width={6} height={6} alt="no-img" />
                    </span>
                    Send
                  </Link>
                </li>
              </ul>
            </div>
            <p className="text-yellow font-normal text-xs leading-4 flex items-start gap-2 py-2 px-3 mt-5">
              <span className="flex items-center w-5 h-5">
                <Image src={"/icons/alert.svg"} width={14} height={13} alt="no-img" />
              </span>
              This Token is unverified. Only interact with tokens you trust.
            </p>
            <div className="mt-5">
              <ul className="flex items-center justify-between mb-5">
                <li>
                  <span className="block text-gray1 font-medium text-[8px] leading-2.5 mb-1">Name</span>
                  <h4 className="text-white1 font-medium text-xs leading-4 flex items-center ">Unknown Token</h4>
                </li>
                <li>
                  <span className="block text-gray1 font-medium text-[8px] leading-2.5 mb-1">Network</span>
                  <h4 className="text-white1 font-medium text-xs leading-4 flex items-center ">Solona</h4>
                </li>
                <li>
                  <span className="block text-gray1 font-medium text-[8px] leading-2.5 mb-1">Mint Address</span>
                  <h4 className="text-white1 font-medium text-xs leading-4 flex items-center gap-1">
                    1111...1111 <Link href={'/'}><Image src={"/icons/copy-icon.svg"} width={10} height={10} alt="no-img" /></Link>
                  </h4>
                </li>
              </ul>
              {showMore && (
                <div className="mb-5">
                  <div className="border-b border-solid border-blue1 py-3 -mx-6 px-6">
                    <h4 className="text-white1 font-medium text-xs leading-4">About </h4>
                  </div>
                  <div className="pt-5">
                    <p className="text-white2 font-normal text-xs leading-4">
                      {"Solana is a highly functional open source project that banks on blockchain technology's permissionless nature to provide decentralized finance (DeFi) solutions. It is a layer 1 network that offers fast speeds and affordable costs. While the idea and initial work on the project began in 2017, Solana was officially launched in March 2020 by the Solana Foundation with headquarters in Geneva, Switzerland."}
                    </p>
                    <ul className="flex items-center flex-wrap gap-4 mt-5">
                      <li>
                        <Link href={'/'} className="bg-blue1 rounded-sm h-[22px] px-[9px] inline-flex items-center justify-center text-white1 font-medium text-[10px] leading-3.5 gap-1.5">
                          <Image src={"/icons/Globe.svg"} width={12} height={12} alt="no-img" /> Homepage
                        </Link>
                      </li>
                      <li>
                        <Link href={'/'} className="bg-blue1 rounded-sm h-[22px] px-[9px] inline-flex items-center justify-center text-white1 font-medium text-[10px] leading-3.5 gap-1.5">
                          <Image src={"/icons/twitterX-icon.svg"} width={12} height={12} alt="no-img" /> Twitter
                        </Link>
                      </li>
                      <li>
                        <Link href={'/'} className="bg-blue1 rounded-sm h-[22px] px-[9px] inline-flex items-center justify-center text-white1 font-medium text-[10px] leading-3.5 gap-1.5">
                          <Image src={"/icons/telegram-icon.svg"} width={12} height={12} alt="no-img" /> Telegram
                        </Link>
                      </li>
                      <li>
                        <Link href={'/'} className="bg-blue1 rounded-sm h-[22px] px-[9px] inline-flex items-center justify-center text-white1 font-medium text-[10px] leading-3.5 gap-1.5">
                          <Image src={"/icons/telegram-icon.svg"} width={12} height={12} alt="no-img" /> Explorer
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
              <button
                onClick={() => setShowMore(!showMore)}
                className="text-primary cursor-pointer font-medium text-[10px] leading-3.5 inline-flex items-center"
              >
                {showMore ? "See less..." : "See more..."}
              </button>
            </div>
          </div>
        </div>
      </div>
      <BottomNavbar />
    </main>
  );
}
