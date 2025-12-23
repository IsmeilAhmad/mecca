import Link from "next/link";
import React from "react";

interface PrimaryLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

const PrimaryLink: React.FC<PrimaryLinkProps> = ({ href, children, className }) => {
  return (
    <Link
      href={href}
      className={`bg-primary rounded-full py-3 px-6 w-full flex items-center justify-center text-center transition hover:opacity-90 ${className || ""}`}
    >
      <span className="text-white1 font-semibold font-poppins text-xs">
        {children}
      </span>
    </Link>
  );
};

export default PrimaryLink;
