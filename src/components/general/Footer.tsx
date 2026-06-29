import React from "react";
import Link from "next/link";
import { FiInstagram, FiFacebook, FiTwitter, FiLinkedin } from "react-icons/fi";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/70 backdrop-blur-2xl">
      <div className="container mx-auto max-w-7xl px-6 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-bold"
            >
              <span className="text-white">BJJ</span>
              <span className="rounded-tr-2xl rounded-bl-2xl bg-primary px-3 py-1 text-white">
                Estate
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              Your trusted partner in finding the perfect home in Kochi.
              Experience seamless property transactions with expert guidance.
            </p>
          </div>

          {/* Properties */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Properties
            </h3>

            <ul className="space-y-3">
              {[
                { name: "All Properties", href: "/properties" },
                { name: "For Rent", href: "/properties?status=rent" },
                { name: "For Sale", href: "/properties?status=sale" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white/60 transition hover:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
                { name: "Blog", href: "/blog" },
                { name: "Privacy Policy", href: "/privacy" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white/60 transition hover:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact Info
            </h3>

            <ul className="space-y-3 text-white/60">
              <li>info@bjjestate.com</li>
              <li>+91 98765 43210</li>
              <li>Ernakulam, Kochi, Kerala</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} BJJ Estate. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {[FiInstagram, FiFacebook, FiTwitter, FiLinkedin].map(
              (Icon, index) => (
                <Link
                  href="#"
                  key={index}
                  className="rounded-full border border-white/10 p-3 text-white/60 transition duration-300 hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon size={18} />
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
