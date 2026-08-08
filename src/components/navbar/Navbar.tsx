"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();

  // Pages with a dark hero background: "/", "/about", and "/property/[id]"
  const isDarkHero = pathname === "/" || pathname === "/about" || pathname?.startsWith("/property/");
  const isLightBg = !isDarkHero;

  const navClass = isLightBg
    ? "mt-6 flex h-20 items-center justify-between rounded-3xl border border-black/10 bg-white/85 px-8 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
    : "mt-6 flex h-20 items-center justify-between rounded-3xl border border-white/20 bg-white/10 px-8 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)]";

  const logoTextClass = isLightBg ? "text-slate-900" : "text-white";

  const linkClass = isLightBg
    ? "text-sm font-medium text-slate-600 transition-all duration-300 hover:text-primary"
    : "text-sm font-medium text-white/90 transition-all duration-300 hover:text-primary";

  const loginButtonClass = isLightBg
    ? "border-black/10 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
    : "border-white/20 bg-white/5 text-white hover:bg-white/10";

  const mobileMenuButtonClass = isLightBg
    ? "flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white/80 text-slate-700 backdrop-blur-xl transition hover:bg-slate-50 lg:hidden"
    : "flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-xl transition lg:hidden";

  const mobileMenuPanelClass = isLightBg
    ? "mt-4 overflow-hidden rounded-3xl border border-black/10 bg-white/95 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] lg:hidden"
    : "mt-4 overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] lg:hidden";

  const mobileMenuLinkClass = isLightBg
    ? "py-3 font-medium text-slate-700 transition hover:text-primary"
    : "py-3 font-medium text-white transition hover:text-primary";

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav className={navClass}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
            <span className={logoTextClass}>BJJ</span>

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
                className={linkClass}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              className={loginButtonClass}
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
            className={mobileMenuButtonClass}
          >
            {isOpen ? <IoClose size={24} /> : <HiOutlineMenuAlt3 size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={mobileMenuPanelClass}>
            <div className="flex flex-col p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={mobileMenuLinkClass}
                >
                  {link.name}
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-3">
                <Button
                  variant="outline"
                  className={loginButtonClass}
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
