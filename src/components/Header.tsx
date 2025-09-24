"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/images/logo.png";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full bg-transparent top-[27px] ">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center">
          <Image
            src={logo}
            alt="INDUSTRICOM Connect"
            width={160}
            height={60}
            priority
          />
        </Link>

        {/* right */}
        <Link href="/connecter"
          className="inline-flex items-center rounded-full bg-neutral-900 px-4 py-2 text-white hover:bg-black shadow-[0px_0px_10px_1px_rgba(230,63,21,0.9)] transition font-accent font-semibold duration-500"
        >
          Se connecter
        </Link>
      </div>
    </header>
  );
}
