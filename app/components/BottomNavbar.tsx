import Image from "next/image"
import Link from "next/link"


const BottomNavbar = () => {
  return (
    <div className="py-3 w-full fixed bottom-0 left-0 border-t border-solid border-blue1 bg-black1">
      <div className="full container mx-auto">
        <ul className="grid grid-cols-5 gap-1.5">
          <li>
            <Link href={'/'} className="h-[52px] w-full flex items-center flex-col justify-center text-gray1 font-medium text-[10px] leading-3.5">
              <span className="w-9 h-9 mb-0.5 flex items-center justify-center"><Image src={"/icons/analytics-icon.svg"} width={20} height={18} alt="no-img" /></span>
              Market
            </Link>
          </li>
          <li>
            <Link href={'/'} className="h-[52px] w-full flex items-center  flex-col justify-center text-gray1 font-medium text-[10px] leading-3.5">
              <span className="w-9 h-9 mb-0.5 flex items-center justify-center"><Image src={"/icons/search-gray.svg"} width={17} height={17} alt="no-img" /></span>
              Explore
            </Link>
          </li>
           <li>
            <Link href={'/'} className="w-[52px] h-[52px] mx-auto rounded-[20px] gradients flex items-center justify-center">
              <span className="flex items-center justify-center"><Image src={"/icons/home-icon.svg"} width={17} height={17} alt="no-img" /></span>
            </Link>
          </li>
           <li>
            <Link href={'/'} className="h-[52px] w-full flex items-center  flex-col justify-center text-gray1 font-medium text-[10px] leading-3.5">
              <span className="w-9 h-9 mb-0.5 flex items-center justify-center"><Image src={"/icons/clock.svg"} width={18} height={18} alt="no-img" /></span>
              History
            </Link>
          </li>
          <li>
            <Link href={'/'} className="h-[52px] w-full flex items-center  flex-col justify-center text-gray1 font-medium text-[10px] leading-3.5">
              <span className="w-9 h-9 mb-0.5 flex items-center justify-center"><Image src={"/icons/setting.svg"} width={18} height={18} alt="no-img" /></span>
              Settings
            </Link>
          </li>
        </ul>
      </div>

    </div>
  )
}

export default BottomNavbar