"use client";



import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="flex items-center space-x-4">
        <Link href="/" className="font-bold">
          Logo
        </Link>
        <Link href="/about" className="hover:underline">
          About Me
        </Link>
        <Link href="/contact" className="hover:underline">
          Project
        </Link>
      </div>
    </nav>
  );
}