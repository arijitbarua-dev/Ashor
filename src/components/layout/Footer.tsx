
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-[#030d0c] text-white">
            <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1fr_auto] sm:gap-8">


                    {/* Logo and Description */}
                    <div className="max-w-xs">
                        <Link href="/" className="inline-flex items-center gap-2">
                            <Image
                                src="/images/logo.jpg"
                                alt="Ashor Logo"
                                width={32}
                                height={32}
                                priority
                                className="h-8 w-8 object-contain"
                            />

                            <span className="text-lg font-bold tracking-tight text-white">
                                ashor
                            </span>
                        </Link>

                        <p className="mt-3 max-w-[250px] text-sm leading-5 text-gray-400">
                            Event tickets for the people who go, and the
                            people who put them on.
                        </p>
                    </div>


                    {/* Navigation Links */}
                    <div className="grid grid-cols-3 gap-6 sm:gap-10 lg:gap-14">

                        {/* Explore */}
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-white">
                                Explore
                            </h3>

                            <ul className="space-y-2.5 text-sm text-gray-400">
                                <li>
                                    <Link
                                        href="/events"
                                        className="transition-colors hover:text-white"
                                    >
                                        All events
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/my-tickets"
                                        className="transition-colors hover:text-white"
                                    >
                                        My tickets
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Organizers */}
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-white">
                                Organizers
                            </h3>

                            <ul className="space-y-2.5 text-sm text-gray-400">
                                <li>
                                    <Link
                                        href="/sell-tickets"
                                        className="transition-colors hover:text-white"
                                    >
                                        Sell tickets
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/dashboard"
                                        className="transition-colors hover:text-white"
                                    >
                                        Dashboard
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Account */}
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-white">
                                Account
                            </h3>

                            <ul className="space-y-2.5 text-sm text-gray-400">
                                <li>
                                    <Link
                                        href="/login"
                                        className="transition-colors hover:text-white"
                                    >
                                        Log in
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/signup"
                                        className="transition-colors hover:text-white"
                                    >
                                        Sign up
                                    </Link>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* Divider */}
                <div className="my-7 border-t border-dotted border-gray-700" />

                {/* Bottom Footer */}
                <div className="flex flex-col gap-3 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} Ashor</p>

                    <p>Payments by Stripe</p>
                </div>

            </div>
        </footer>
    );
}