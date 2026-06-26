"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [showPages, setShowPages] = useState(false);

  return (
    <>
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-md relative">

        
        <div>
          <Image
            src="/logo.png"
            alt="Logo"
            width={140}
            height={60}
            className="h-auto"
          />
        </div>

   
        <nav>
          <ul className="flex items-center gap-8 font-medium">
            <li>
              <Link href="/" className="hover:text-blue-600 transition">
                Home
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-blue-600 transition">
                About
              </Link>
            </li>

        


            <li className="relative">
              <button
                onClick={() => setShowPages(!showPages)}
                className="flex items-center gap-1 hover:text-blue-600 transition cursor-pointer"
              >
                Pages
                <ChevronDown size={18} />
              </button>

              {showPages && (
                <div className="absolute top-10 left-0 bg-white shadow-lg rounded-lg w-44 py-2 z-50">
                  <Link
                    href="/testimonials"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Testimonials
                  </Link>

                  <Link
                    href="/ourteam"
                    // ya route hai bina space 
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Our Team 
                    {/* ya vo words  hai jo dikta hai */}
                  </Link>

                  <Link
                    href="/jobdetails"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Jobs
                  </Link>
                </div>
              )}
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600 transition">
                Contact
              </Link>
            </li>

            <li>
              <Link href="/login" className="hover:text-blue-600 transition">
                Login
              </Link>
            </li>


           
          </ul>
        </nav>
      </header>
    </>
  );
}