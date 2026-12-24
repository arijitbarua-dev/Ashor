
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { signOut, useSession } from "@/lib/auth-client";
import { getOverviewPathByRole } from "@/lib/role-redirect";

function getInitials(name?: string | null) {
  const parts = (name || "U").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const user = session?.user as
    | { name?: string | null; email?: string | null; image?: string | null; role?: string | null }
    | undefined;
  const dashboardHref = getOverviewPathByRole(user?.role);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
    router.refresh();
  };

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

        {/* Desktop Auth / User Session */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                href={dashboardHref}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-gray-100"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User avatar"}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#174b4b] text-xs font-bold text-white">
                    {getInitials(user.name)}
                  </div>
                )}
                <span className="max-w-[140px] truncate text-sm font-semibold text-[#071313]">
                  {user.name || user.email}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-gray-200 px-3 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-100"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </>
          ) : (
            <>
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
            </>
          )}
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

                {user ? (
                  <>
                    <Link
                      href={dashboardHref}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-gray-100"
                    >
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name || "User avatar"}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#174b4b] text-xs font-bold text-white">
                          {getInitials(user.name)}
                        </div>
                      )}
                      <span className="truncate text-sm font-semibold text-[#071313]">
                        {user.name || user.email}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-900 hover:bg-gray-100"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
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
                  </>
                )}

              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  );
}