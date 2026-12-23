"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    EventThumbnail,
    KpiCard,
    StatusPill,
    type EventArtworkKind,
} from "@/app/components/dashboard/overview-shared";
import { useSession } from "@/lib/auth-client";

interface BookingRow {
    id: string;
    event: string;
    date: string;
    tickets: string;
    code: string;
    amount: string;
    paymentNote: string;
    status: "Paid" | "Pending" | "Approved";
    artwork: EventArtworkKind;
    actionLabel: "View" | "Pay now" | "Open ticket";
}

const RECENT_BOOKINGS: BookingRow[] = [
    {
        id: "winter-frequencies",
        event: "Winter Frequencies",
        date: "15 Jan 2027",
        tickets: "2 × Front standing",
        code: "ASH-20419",
        amount: "৳4,080",
        paymentNote: "Paid by card",
        status: "Paid",
        artwork: "winter-frequencies",
        actionLabel: "View",
    },
    {
        id: "short-reel-festival",
        event: "Short Reel Festival",
        date: "29 Jan 2027",
        tickets: "2 × Day pass",
        code: "ASH-20402",
        amount: "৳680",
        paymentNote: "Not paid yet",
        status: "Pending",
        artwork: "harbour-shorts",
        actionLabel: "Pay now",
    },
    {
        id: "first-pot",
        event: "First Pot: clay workshop",
        date: "9 Jan 2027",
        tickets: "1 × Wheel seat",
        code: "ASH-20377",
        amount: "৳1,840",
        paymentNote: "Paid by card",
        status: "Approved",
        artwork: "clay-pot",
        actionLabel: "Open ticket",
    },
];

function TicketQrSvg() {
    return (
        <svg
            viewBox="0 0 84 84"
            className="h-24 w-24 text-[#071414]"
            fill="currentColor"
            aria-label="Ticket QR code"
        >
            {/* Top-left finder */}
            <path d="M4 4h24v24H4V4zm4 4v16h16V8H8zm4 4h8v8h-8v-8z" />
            {/* Top-right finder */}
            <path d="M56 4h24v24H56V4zm4 4v16h16V8H60zm4 4h8v8h-8v-8z" />
            {/* Bottom-left finder */}
            <path d="M4 56h24v24H4V56zm4 4v16h16V60H8zm4 4h8v8h-8v-8z" />
            {/* Data modules */}
            <rect x="34" y="4" width="6" height="6" />
            <rect x="44" y="4" width="6" height="6" />
            <rect x="34" y="14" width="6" height="6" />
            <rect x="44" y="18" width="6" height="6" />
            <rect x="34" y="28" width="12" height="6" />
            <rect x="4" y="34" width="6" height="6" />
            <rect x="14" y="34" width="12" height="6" />
            <rect x="32" y="38" width="6" height="10" />
            <rect x="44" y="34" width="10" height="6" />
            <rect x="60" y="34" width="6" height="6" />
            <rect x="72" y="34" width="8" height="6" />
            <rect x="8" y="44" width="10" height="6" />
            <rect x="22" y="44" width="6" height="6" />
            <rect x="44" y="44" width="6" height="12" />
            <rect x="54" y="44" width="12" height="6" />
            <rect x="70" y="44" width="10" height="6" />
            <rect x="34" y="56" width="6" height="6" />
            <rect x="56" y="56" width="6" height="6" />
            <rect x="66" y="56" width="14" height="6" />
            <rect x="34" y="66" width="12" height="6" />
            <rect x="50" y="66" width="6" height="14" />
            <rect x="62" y="66" width="6" height="6" />
            <rect x="74" y="66" width="6" height="14" />
            <rect x="34" y="74" width="10" height="6" />
            <rect x="60" y="74" width="10" height="6" />
        </svg>
    );
}

export default function AttendeeOverviewPage() {
    const { data: session } = useSession();
    const firstName = session?.user?.name?.trim().split(/\s+/)[0] || "Nusrat";

    return (
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
                        Hi {firstName}
                    </h1>
                    <p className="mt-1 text-sm text-[#5F7373]">
                        Here is what you have booked.
                    </p>
                </div>

                <Link href="/events">
                    <Button
                        type="button"
                        className="h-10 gap-2 rounded-lg bg-[#020D0C] px-4 text-sm font-semibold text-white hover:bg-[#12494B]"
                    >
                        <Search className="h-4 w-4" />
                        Find events
                    </Button>
                </Link>
            </div>

            {/* KPI CARDS */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <KpiCard
                    label="Upcoming bookings"
                    value="3"
                    subtext="5 tickets in total"
                />
                <KpiCard
                    label="Spent on tickets"
                    value="৳6,460"
                    subtext="Refunds not counted"
                />
                <KpiCard
                    label="Events attended"
                    value="1"
                    subtext="Since November 2026"
                />
            </div>

            {/* FEATURED NEXT EVENT TICKET CARD */}
            <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E5ECEC] bg-white md:grid-cols-[210px_1fr_auto]">
                {/* ARTWORK PANEL */}
                <div className="flex flex-col items-center justify-center bg-[#B7D6EC] px-6 py-6">
                    <svg
                        viewBox="0 0 120 120"
                        className="h-28 w-28"
                        aria-hidden="true"
                    >
                        <ellipse cx="60" cy="100" rx="44" ry="11" fill="#183A3B" />
                        <path
                            d="M42 28H78L72 41C84 48 88 62 84 78C80 91 71 99 60 99C49 99 40 91 36 78C32 62 36 48 48 41L42 28Z"
                            fill="#F06B47"
                        />
                        <ellipse cx="60" cy="28" rx="18" ry="5" fill="#071414" />
                        <path d="M36 63H84" stroke="#F8D8C8" strokeWidth="4" />
                        <path d="M38 74H82" stroke="#F8D8C8" strokeWidth="4" />
                    </svg>
                    <span className="mt-1 text-lg font-bold tracking-tight text-[#071414]">
                        First Pot
                    </span>
                </div>

                {/* EVENT DETAILS */}
                <div className="flex flex-col justify-between p-6">
                    <div>
                        <p className="text-xs font-semibold text-[#5B7A1B]">
                            Your next event is in 17 days
                        </p>
                        <h2 className="mt-1 text-xl font-bold tracking-tight text-[#071414] sm:text-2xl">
                            First Pot: clay workshop
                        </h2>
                        <p className="mt-2 text-sm text-[#4A5D5D]">
                            Sat 9 Jan 2027, 11:00 AM
                        </p>
                        <p className="text-sm text-[#5F7373]">
                            Mati Studio, Dhanmondi, Dhaka
                        </p>
                    </div>

                    <div className="mt-5">
                        <StatusPill status="Approved" />
                    </div>
                </div>

                {/* QR CODE PANEL */}
                <div className="flex flex-col items-center justify-center gap-3 border-t border-dashed border-[#D5E0E0] px-8 py-6 md:border-t-0 md:border-l">
                    <TicketQrSvg />
                    <Button
                        type="button"
                        className="h-9 rounded-lg bg-[#12494B] px-5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                    >
                        Open ticket
                    </Button>
                </div>
            </div>

            {/* RECENT BOOKINGS */}
            <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-[#071414]">
                        Recent bookings
                    </h2>
                    <Link
                        href="/attendee/tickets"
                        className="text-xs font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
                    >
                        See all
                    </Link>
                </div>

                <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC]">
                    <table className="w-full min-w-[640px] border-collapse text-left">
                        <thead>
                            <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
                                <th className="px-4 py-3 font-medium">Event</th>
                                <th className="px-4 py-3 font-medium">Tickets</th>
                                <th className="px-4 py-3 font-medium">Payment</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 text-right font-medium" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5ECEC] text-sm">
                            {RECENT_BOOKINGS.map((booking) => (
                                <tr key={booking.id} className="bg-white hover:bg-[#FAFDFD]">
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <EventThumbnail kind={booking.artwork} />
                                            <div>
                                                <p className="font-semibold text-[#071414]">
                                                    {booking.event}
                                                </p>
                                                <p className="text-xs text-[#6B7F7F]">{booking.date}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <p className="font-medium text-[#071414]">
                                            {booking.tickets}
                                        </p>
                                        <p className="text-xs text-[#6B7F7F]">{booking.code}</p>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <p className="font-semibold text-[#071414]">
                                            {booking.amount}
                                        </p>
                                        <p className="text-xs text-[#6B7F7F]">
                                            {booking.paymentNote}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <StatusPill status={booking.status} />
                                    </td>
                                    <td className="px-4 py-3.5 text-right">
                                        {booking.actionLabel === "View" && (
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                className="h-8 rounded-lg border-[#D5E0E0] bg-white px-4 text-xs font-semibold text-[#071414] hover:bg-gray-50"
                                            >
                                                View
                                            </Button>
                                        )}
                                        {booking.actionLabel === "Pay now" && (
                                            <Button
                                                type="button"
                                                size="sm"
                                                className="h-8 rounded-lg bg-[#A9DF32] px-4 text-xs font-semibold text-[#071414] hover:bg-[#98CE25]"
                                            >
                                                Pay now
                                            </Button>
                                        )}
                                        {booking.actionLabel === "Open ticket" && (
                                            <Button
                                                type="button"
                                                size="sm"
                                                className="h-8 rounded-lg bg-[#12494B] px-4 text-xs font-semibold text-white hover:bg-[#0D3739]"
                                            >
                                                Open ticket
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}