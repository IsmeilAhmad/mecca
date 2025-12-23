
import Image from "next/image";
import Link from "next/link";
import Tabs from "../../components/Tabs";
import CryptoDropdown from "../../components/CryptoDropdown";
import SecondaryLink from "../../components/common/SecondaryLink";
import BottomNavbar from "../../components/BottomNavbar";
import { Menu, MenuButton, MenuItem, MenuItems, Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'


export default function Home() {

  const options1 = [
    { label: "SOL", value: "sol", icon: "/icons/sol-icon.svg" },
    { label: "BTC", value: "btc", icon: "/icons/bitcoin.svg" },
  ];

  const options2 = [
    { label: "BTC", value: "btc", icon: "/icons/bitcoin.svg" },
    { label: "SOL", value: "sol", icon: "/icons/sol-icon.svg" },
  ];

  return (
    <main className="w-full h-[calc(100vh_-_77px)] overflow-y-scroll bg-black1 p-6">
      <div className="w-full container mx-auto flex-1 h-full">
        <div className="flex items-center justify-between">
          <span className="rounded-full text-primary font-poppins font-normal text-[18.45px] leading-normal tracking-[0.369px] w-12 h-12 flex items-center justify-center bg-[url('/icons/user-icon.svg')] bg-no-repeat bg-center bg-cover">MS</span>
          <div className="">
            <Tabs />
          </div>
          <Link href={'/'} className="w-6 h-6 opacity-0 flex items-center justify-center"><Image src={"/icons/search.svg"} width={16} height={16} alt="no-img" /></Link>
        </div>
        {/**** SWAP TAB ****/}
        <div className="py-5">
          <div className="">
            <div className="flex items-center justify-between">
              <span className="flex items-center font-poppins font-medium text-[10px] leading-3.5 text-gray1">SELL</span>
              <p className="text-white1 font-poppins font-medium text-[10px] leading-3.5">Max:0</p>
            </div>
            <div className="flex items-center justify-between mt-2.5">
              <CryptoDropdown options={options1} />
              <span className="flex items-center font-poppins font-semibold text-base leading-5 text-black2">0</span>
            </div>
          </div>
          <div className="flex items-center justify-center relative my-6">
            <div className="bg-blue1 w-full h-px absolute left-0 top-1/2 -translate-y-1/2"></div>
            <Link href={'/'} className="bg-blue1 rounded-[20px] inline-flex relative z-50 items-center h-[26.52] border-[5px] border-solid border-black1 px-3"><Image src={"/icons/swap-icon.svg"} width={10} height={12} alt="no-img" /></Link>
          </div>
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <span className="flex items-center font-poppins gap-1 font-medium text-[10px] leading-3.5 text-gray1">BUY <Image src={"/icons/info-icon.svg"} width={12} height={12} alt="no-img" /></span>
              <p className="text-gray1 font-poppins font-medium text-[10px] leading-3.5">Balance:0</p>
            </div>
            <div className="flex items-center justify-between mt-2.5">
              <CryptoDropdown options={options2} />
              <span className="flex items-center font-poppins font-semibold text-base leading-5 text-black2">0</span>
            </div>
          </div>
          <SecondaryLink href="/" >
            Swap
          </SecondaryLink>
        </div>
        {/**** LIMIT TAB ****/}
        <div className="py-5">
          <div className="">
            <div className="flex items-center justify-between">
              <span className="flex items-center font-poppins font-medium text-[10px] leading-3.5 text-gray1">SELL</span>
              <p className="text-white1 font-poppins font-medium text-[10px] leading-3.5">Max:0</p>
            </div>
            <div className="flex items-center justify-between mt-2.5">
              <CryptoDropdown options={options1} />
              <span className="flex items-center font-poppins font-semibold text-base leading-5 text-black2">0</span>
            </div>
          </div>
          <div className="flex items-center justify-center relative my-6">
            <div className="bg-blue1 w-full h-px absolute left-0 top-1/2 -translate-y-1/2"></div>
            <Link href={'/'} className="bg-blue1 rounded-[20px] inline-flex relative z-50 items-center h-[26.52] border-[5px] border-solid border-black1 px-3"><Image src={"/icons/swap-icon.svg"} width={10} height={12} alt="no-img" /></Link>
          </div>
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center font-poppins gap-1 font-medium text-[10px] leading-3.5 text-gray1">BUY <Image src={"/icons/info-icon.svg"} width={12} height={12} alt="no-img" /></span>
              <p className="text-gray1 font-poppins font-medium text-[10px] leading-3.5">Balance:0</p>
            </div>
            <div className="flex items-center justify-between mt-2.5">
              <CryptoDropdown options={options2} />
              <span className="flex items-center font-poppins font-semibold text-base leading-5 text-black2">0</span>
            </div>
          </div>
          <div className="">
            <div className="flex items-center justify-between mb-2.5">
              <span className="flex items-center font-poppins gap-1 font-medium text-[10px] leading-3.5 text-gray1">SELL SOL AT PRICE <Image src={"/icons/info-icon.svg"} width={12} height={12} alt="no-img" /></span>
              <p className="text-white1 font-poppins font-medium text-[10px] leading-3.5">Market:181.66</p>
            </div>
            <div className="mb-6 flex items-center justify-between px-3 h-12 rounded-lg border border-solid border-gray2">
              <div className="flex items-center text-white1 font-medium text-sm leading-[18px] gap-1.5">
                <Image src={"/icons/bitcoin.svg"} width={18} height={18} alt="no-img" />
                BNB
              </div>
              <p className="text-white1 font-medium text-xs leading-4">181.532</p>
            </div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="flex items-center font-poppins gap-1 font-medium text-[10px] leading-3.5 text-gray1">Expiry <Image src={"/icons/info-icon.svg"} width={12} height={12} alt="no-img" /></span>
              <Menu>
                <MenuButton className='bg-blue1 h-7 flex items-center justify-center rounded-[20px] text-gray1 font-semibold font-poppins text-[10px] leading-3.5 gap-[7px] pl-3  pr-[15px]'>My account <Image src={"/icons/down-arrow-gray.svg"} width={6} height={7} alt="no-img" /></MenuButton>
                <MenuItems anchor="bottom" className='bg-blue1 rounded-2xl p-2'>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      15 minutes
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      1 hour
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      3 days
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      7 days
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      30 days
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      90 days
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="flex items-center text-white1 font-medium font-poppins text-[10px] leading-3.5 p-3 data-focus:bg-transparent" href="">
                      Never
                    </a>
                  </MenuItem>
                </MenuItems>
              </Menu>
            </div>
            <SecondaryLink href="/" >
              Place order
            </SecondaryLink>
            <div className="mt-5">
              <TabGroup>
                <TabList className='border-b border-solid border-gray3'>
                  <Tab className='cursor-pointer font-medium text-xs leading-4 text-gray4 inline-flex items-center justify-center border-b border-solid border-transparent h-10 px-[13px] focus:not-data-focus:outline-none focus:ring-0 data-focus:outline-transparent data-focus:outline-0 data-selected:border-primary'>Open orders</Tab>
                  <Tab className='cursor-pointer font-medium text-xs leading-4 text-gray4 inline-flex items-center justify-center border-b border-solid border-transparent h-10 px-[13px] focus:not-data-focus:outline-none focus:ring-0 data-focus:outline-transparent data-focus:outline-0 data-selected:border-primary'>Order history</Tab>
                </TabList>
                <TabPanels className='p-5'>
                  <TabPanel>
                    <p className="text-gray5 mt-10 text-center font-medium text-[10px] leading-3.5">No completed orders</p>
                  </TabPanel>
                  <TabPanel>Content 2</TabPanel>
                </TabPanels>
              </TabGroup>
            </div>
          </div>
        </div>
        <BottomNavbar />

      </div>
    </main>

  );
}
