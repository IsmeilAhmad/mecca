"use client";
import { useState } from "react";
import Image from "next/image";

interface Option {
  label: string;
  value: string;
  icon: string;
}

interface Props {
  options: Option[];
  defaultIndex?: number;
}

export default function CryptoDropdown({ options, defaultIndex = 0 }: Props) {
  const [selected, setSelected] = useState<Option>(options[defaultIndex]);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      {/* Dropdown Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 bg-blue1 text-white1 font-poppins font-medium cursor-pointer text-sm leading-[18px] px-3.5 h-[34px] rounded-full"
      >
        <Image src={selected.icon} alt={selected.label} width={20} height={20} />
        <span>{selected.label}</span>
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>
         <Image src={"/icons/down-arrow.svg"} width={10} height={6} alt="no-img" />
        </span>
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute mt-2 w-40 bg-[#161b22] rounded-lg shadow-lg z-10">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
              className="flex items-center gap-2 w-full px-3 py-2 text-left text-white hover:bg-gray-700 rounded-lg"
            >
              <Image src={option.icon} alt={option.label} width={20} height={20} />
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
