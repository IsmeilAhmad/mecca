import Image from "next/image";
import PrimaryLink from "./components/common/PrimaryLink";
import SecondaryLink from "./components/common/SecondaryLink";

export default function Home() {
  return (
    <main className="w-full h-screen bg-black1 p-6">
      <div className="w-full container mx-auto flex-1 h-full">
        <div className="flex-1 w-full flex flex-col h-full">
        <div className="flex flex-col flex-1 items-center justify-center">
        <Image src={"/images/meeca-logo.svg"} width={82} height={82} alt="no-img" />
        <h1 className="text-2xl font-semibold text-white1 mb-1 mt-6 text-center">MECCA PAY</h1>
        <p className="text-xs font-poppins font-medium text-gray1 text-center">Pocket User Wallet</p>
        </div>

      <div className="flex flex-col gap-4">
        <PrimaryLink href="/" >
          Create Wallet
        </PrimaryLink>
        <SecondaryLink href="/" >
          I already have a wallet
        </SecondaryLink>
      </div>

      </div>
      </div>
    </main>

  );
}
