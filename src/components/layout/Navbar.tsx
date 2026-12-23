
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    { name: "Sell tickets", href: "/sell-tickets" },
  ];

  const isActiveLink = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo + Brand Name */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/logo.jpg"
            alt="Ashor logo"
            width={36}
            height={36}
            priority
            className="h-8 w-8 object-contain"
          />

          <span className="text-lg font-bold tracking-tight text-[#071313]">
            ashor
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActiveLink(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#174b4b] text-white"
                    : "text-gray-900 hover:bg-gray-100"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="px-3 py-2 text-sm font-semibold text-gray-900 transition-colors hover:text-gray-600"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#071313] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#174b4b]"
          >
            Sign up
          </Link>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-gray-900 hover:bg-gray-100">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open navigation menu</span>
            </SheetTrigger>

            <SheetContent side="right" className="w-[280px]">
              <div className="mt-8 flex flex-col gap-3">

                {/* Mobile Logo + Brand Name */}
                <Link
                  href="/"
                  className="mb-5 inline-flex items-center gap-2"
                >
                  <Image
                    src="/images/logo.jpg"
                    alt="Ashor logo"
                    width={36}
                    height={36}
                    className="h-8 w-8 object-contain"
                  />

                  <span className="text-lg font-bold tracking-tight text-[#071313]">
                    ashor
                  </span>
                </Link>

                {/* Mobile Links */}
                {navLinks.map((link) => {
                  const active = isActiveLink(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                        active
                          ? "bg-[#174b4b] text-white"
                          : "text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                <div className="my-3 border-t border-gray-200" />

                {/* Mobile Login */}
                <Link
                  href="/login"
                  className="rounded-lg px-4 py-3 text-base font-semibold text-gray-900 hover:bg-gray-100"
                >
                  Log in
                </Link>

                {/* Mobile Sign Up */}
                <Link
                  href="/signup"
                  className="flex h-11 w-full items-center justify-center rounded-lg bg-[#071313] text-base font-semibold text-white transition-colors hover:bg-[#174b4b]"
                >
                  Sign up
                </Link>

              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  );
}