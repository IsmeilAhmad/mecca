import Link from "next/link";
import React from "react";

interface PrimaryLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

const SecondaryLink: React.FC<PrimaryLinkProps> = ({ href, children, className }) => {
  return (
    <Link
      href={href}
      className={`bg-gray2 rounded-full py-3 px-6 w-full flex items-center justify-center text-center transition hover:opacity-90 ${className || ""}`}
    >
      <span className="text-white1 font-semibold font-poppins text-xs">
        {children}
      </span>
    </Link>
  );
};

export default SecondaryLink;
