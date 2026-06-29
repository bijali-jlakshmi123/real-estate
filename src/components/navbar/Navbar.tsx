"use client";

import Link from "next/link";
import { useState } from "react";
import { FaHome } from "react-icons/fa";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import Button from "@/components/ui/Button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Properties", href: "/properties" },
  { name: "MarketPlace", href: "/marketplace" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav
          className="
            mt-6
            flex
            h-20
            items-center
            justify-between
            rounded-3xl
            border
            border-white/20
            bg-white/10
            px-8
            backdrop-blur-2xl
            shadow-[0_8px_32px_rgba(0,0,0,0.15)]
          "
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
            <span className="text-white">BJJ</span>

            <span className="rounded-tr-2xl rounded-bl-2xl bg-primary px-3 py-1 text-white">
              Estate
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="
                  text-sm
                  font-medium
                  text-white/90
                  transition-all
                  duration-300
                  hover:text-primary
                "
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              className="
                border-white/20
                bg-white/5
                text-white
                hover:bg-white/10
              "
            >
              Login
            </Button>

            <Button variant="primary" icon={<FaHome />} iconPosition="right">
              Add Property
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              border
              border-white/20
              bg-white/10
              text-white
              backdrop-blur-xl
              transition
              lg:hidden
            "
          >
            {isOpen ? <IoClose size={24} /> : <HiOutlineMenuAlt3 size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="
              mt-4
              overflow-hidden
              rounded-3xl
              border
              border-white/20
              bg-white/10
              backdrop-blur-2xl
              shadow-[0_8px_32px_rgba(0,0,0,0.15)]
              lg:hidden
            "
          >
            <div className="flex flex-col p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="
                    py-3
                    font-medium
                    text-white
                    transition
                    hover:text-primary
                  "
                >
                  {link.name}
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-3">
                <Button
                  variant="outline"
                  className="
                    border-white/20
                    bg-white/5
                    text-white
                  "
                >
                  Login
                </Button>

                <Button
                  variant="primary"
                  icon={<FaHome />}
                  iconPosition="right"
                >
                  Add Property
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
