"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/images/logo.png";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import TicketModal from "./Dashboard/TicketModal";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/utilisateurs", label: "Créer un utilisateur" },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between rounded-full bg-black shadow-lg px-6 py-3">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center">
            <Image
              src={logo}
              alt="INDUSTRICOM Connect"
              width={140}
              height={50}
              priority
            />
          </Link>

          {/* Menu */}
          <nav className="flex items-center gap-6 md:hidden">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`pb-1 text-sm font-medium transition ${
                    active
                      ? "text-white border-b-2 border-orange-500"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Buttons */}
          <div className="flex items-center gap-6 md:hidden">
            <TicketModal />
            <button
              onClick={() => signOut({ callbackUrl: "/connecter" })}
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-black font-semibold shadow-[0_8px_24px_rgba(233,62,30,0.35)] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/30"
            >
              Déconnexion
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 mx-4 rounded-xl bg-black shadow-lg p-6 space-y-4">
          <nav className="flex flex-col gap-4">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-medium transition ${
                    active
                      ? "text-white border-b-2 border-orange-500"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <TicketModal />
            <button
              onClick={() => {
                setMenuOpen(false);
                signOut({ callbackUrl: "/connecter" });
              }}
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-black font-semibold shadow-[0_8px_24px_rgba(233,62,30,0.35)] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/30"
            >
              Déconnexion
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
