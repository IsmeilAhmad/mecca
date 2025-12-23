

import Image from "next/image";
import Link from "next/link";


export default function Home() {

  return (
    <>
      <main className="w-full h-screen bg-black1 p-6">
        <div className="w-full container mx-auto flex-1 h-full">
          <div className="flex items-center justify-between gap-4">
            <Link href={'/SendSecreen'} className="w-6 h-6 flex items-center justify-center"><Image src={"/icons/back-arrow.svg"} width={16} height={16} alt="no-img" /></Link>
            <div className="flex-1 w-full">
              <h4 className="text-white1 font-medium text-base leading-5">Send to</h4>
            </div>
            <Link
              href={'/'} className="w-6 h-6 opacity-0 flex items-center justify-center"><Image src={"/icons/ic-qr.svg"} width={24} height={24} alt="no-img" /></Link>
          </div>
          <div className="mt-6">
            <div className="mt-5">
              <div className="flex items-center gap-5">
                <span className="bg-gray7 w-12 h-12 flex items-center justify-center rounded-full">
                  <Image src={"/icons/wallet-icon.svg"} width={20} height={18} alt="no-img" />
                </span>
                <h4 className="text-white1 font-medium text-sm leading-[18px]">CV7B...Dozz</h4>
              </div>
              <form className="relative mt-[22px]">
                <input type="text" className="border border-solid border-gray7 pr-12 rounded-[40px] h-10 w-full pl-4 text-white placeholder:text-gray1 font-normal text-xs leading-4 focus:ring-0 focus:outline-0" placeholder="Search & Select token" />
                <Link className="flex items-center justify-center w-6 h-6 absolute top-1/2 -translate-y-1/2 right-4" href={'/'}><Image src={"/icons/search.svg"} width={12} height={12} alt="no-img" /></Link>
              </form>
              <div className="mt-[66px]">
                <h4 className="text-gray1 font-semibold text-[54px] leading-11 flex items-end justify-center">0<span className="flex mb-0.5 ml-0.5 items-center justify-center text-[10px] leading-2.5">SOL</span></h4>
                <span className="text-gray1 text-center mt-3 font-semibold text-[10px] leading-3 block">$00.00</span>
                <p className="text-xs font-medium leading-4 text-center text-yellow mt-4">You need 0.0001001 SOL for network fees</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
