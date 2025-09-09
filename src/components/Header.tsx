"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-green-700 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Daim Luxe
        </Link>

        {/* Menu */}
        <nav>
          <ul className="flex space-x-6 text-lg font-medium">
            <li>
              <Link href="/" className="hover:text-green-200 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-green-200 transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-green-200 transition">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
