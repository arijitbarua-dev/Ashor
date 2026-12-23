"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCard, StatusPill } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";

interface DailySale {
    day: string;
    count: number;
    showAxisLabel?: boolean;
    showValueLabel?: boolean;
}

interface SeatAvailability {
    event: string;
    statusLabel: string;
    totalTicks: number;
    remainingTicks: number;
}

interface BookingApprovalRow {
    id: string;
    attendee: string;
    code: string;
    event: string;
    tickets: string;
    total: string;
    status: "Paid" | "Approved" | "Cancelled";
}

const DAILY_SALES: DailySale[] = [
    { day: "9 Dec", count: 32 },
    { day: "10 Dec", count: 39, showAxisLabel: true },
    { day: "11 Dec", count: 35 },
    { day: "12 Dec", count: 55 },
    { day: "13 Dec", count: 63, showAxisLabel: true },
    { day: "14 Dec", count: 43 },
    { day: "15 Dec", count: 40 },
    { day: "16 Dec", count: 46, showAxisLabel: true },
    { day: "17 Dec", count: 59 },
    { day: "18 Dec", count: 72, showValueLabel: true },
    { day: "19 Dec", count: 66, showAxisLabel: true },
    { day: "20 Dec", count: 48 },
    { day: "21 Dec", count: 54 },
    { day: "22 Dec", count: 63, showAxisLabel: true, showValueLabel: true },
];

const SEATS_BY_EVENT: SeatAvailability[] = [
    {
        event: "Winter Frequencies",
        statusLabel: "86 left",
        totalTicks: 30,
        remainingTicks: 4,
    },
    {
        event: "Short Reel Festival",
        statusLabel: "140 left",
        totalTicks: 30,
        remainingTicks: 12,
    },
    {
        event: "Lantern Qawwali Night",
        statusLabel: "Sold out",
        totalTicks: 30,
        remainingTicks: 0,
    },
];

const INITIAL_BOOKINGS: BookingApprovalRow[] = [
    {
        id: "ASH-20419",
        attendee: "Nusrat Jahan",
        code: "ASH-20419",
        event: "Winter Frequencies",
        tickets: "2 × Front standing",
        total: "৳4,080",
        status: "Paid",
    },
    {
        id: "ASH-20418",
        attendee: "Imran Hossain",
        code: "ASH-20418",
        event: "Winter Frequencies",
        tickets: "4 × General",
        total: "৳4,960",
        status: "Paid",
    },
    {
        id: "ASH-20415",
        attendee: "Sadia Islam",
        code: "ASH-20415",
        event: "Short Reel Festival",
        tickets: "1 × Day pass",
        total: "৳340",
        status: "Paid",
    },
];

export default function OrganizerOverviewPage() {
    const [bookings, setBookings] = useState<BookingApprovalRow[]>(INITIAL_BOOKINGS);

    const maxDailyCount = Math.max(...DAILY_SALES.map((d) => d.count));
    const waitingCount = bookings.filter((b) => b.status === "Paid").length;

    const handleBookingDecision = (
        id: string,
        nextStatus: "Approved" | "Cancelled"
    ) => {
        setBookings((prev) =>
            prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row))
        );
    };

    return (
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
                        Northbound Live
                    </h1>
                    <p className="mt-1 text-sm text-[#5F7373]">
                        Sales and bookings for your events only.
                    </p>
                </div>

                <Link href="/organizer/create-event">
                    <Button
                        type="button"
                        className="h-10 gap-1.5 rounded-lg bg-[#A9DF32] px-4 text-sm font-semibold text-[#071414] hover:bg-[#98CE25]"
                    >
                        <Plus className="h-4 w-4" />
                        Create event
                    </Button>
                </Link>
            </div>

            {/* KPI CARDS */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <KpiCard
                    label="Ticket revenue"
                    value="৳1,171,600"
                    subtext="Across 3 events on sale"
                />
                <KpiCard
                    label="Tickets sold"
                    value="1,024"
                    subtext="690 in the last 14 days"
                />
                <KpiCard
                    label="Seats still open"
                    value="226"
                    subtext="Out of 1,250"
                />
                <KpiCard
                    label="Waiting for you"
                    value={String(waitingCount)}
                    subtext="Paid bookings to approve"
                />
            </div>

            {/* CHARTS ROW */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* TICKETS SOLD PER DAY */}
                <div className="rounded-xl border border-[#E5ECEC] bg-white p-5 lg:col-span-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-semibold text-[#071414]">
                            Tickets sold per day
                        </h2>
                        <span className="text-xs font-medium text-[#6B7F7F]">
                            9 to 22 Dec 2026
                        </span>
                    </div>

                    <div className="mt-5 flex h-52 items-end gap-1.5 border-b border-[#E5ECEC] pt-6 sm:gap-2">
                        {DAILY_SALES.map((item) => {
                            const heightPct = Math.round((item.count / maxDailyCount) * 100);
                            return (
                                <div
                                    key={item.day}
                                    className="flex h-full flex-1 flex-col items-center justify-end"
                                >
                                    {item.showValueLabel && (
                                        <span className="mb-1 text-[11px] font-bold text-[#071414]">
                                            {item.count}
                                        </span>
                                    )}
                                    <div
                                        style={{ height: `${Math.max(heightPct, 16)}%` }}
                                        className="w-full rounded-t bg-[#12494B] transition-all"
                                        title={`${item.day}: ${item.count} tickets`}
                                    />
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-2.5 flex gap-1.5 sm:gap-2">
                        {DAILY_SALES.map((item) => (
                            <span
                                key={item.day}
                                className="flex-1 text-center text-[10px] text-[#6B7F7F] sm:text-[11px]"
                            >
                                {item.showAxisLabel ? item.day : ""}
                            </span>
                        ))}
                    </div>
                </div>

                {/* SEATS BY EVENT */}
                <div className="rounded-xl border border-[#E5ECEC] bg-white p-5">
                    <h2 className="text-base font-semibold text-[#071414]">
                        Seats by event
                    </h2>

                    <div className="mt-5 space-y-5">
                        {SEATS_BY_EVENT.map((item) => {
                            const soldTicks = item.totalTicks - item.remainingTicks;
                            return (
                                <div key={item.event}>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-semibold text-[#071414]">
                                            {item.event}
                                        </span>
                                        <span className="text-[#5F7373]">{item.statusLabel}</span>
                                    </div>
                                    <div className="mt-2 flex items-center gap-[3px]">
                                        {Array.from({ length: item.totalTicks }).map((_, idx) => {
                                            const isRemaining = idx >= soldTicks;
                                            return (
                                                <span
                                                    key={idx}
                                                    className={cn(
                                                        "h-3.5 flex-1 rounded-[1px]",
                                                        isRemaining ? "bg-[#6B8E23]" : "bg-[#D9E2E2]"
                                                    )}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* BOOKINGS TO APPROVE TABLE */}
            <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-[#071414]">
                        Bookings to approve
                    </h2>
                    <Link
                        href="/organizer/bookings"
                        className="text-xs font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
                    >
                        All bookings
                    </Link>
                </div>

                <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC]">
                    <table className="w-full min-w-[640px] border-collapse text-left">
                        <thead>
                            <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
                                <th className="px-4 py-3 font-medium">Attendee</th>
                                <th className="px-4 py-3 font-medium">Event</th>
                                <th className="px-4 py-3 font-medium">Tickets</th>
                                <th className="px-4 py-3 font-medium">Total</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 text-right font-medium" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5ECEC] text-sm">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="bg-white hover:bg-[#FAFDFD]">
                                    <td className="px-4 py-3.5">
                                        <p className="font-semibold text-[#071414]">
                                            {booking.attendee}
                                        </p>
                                        <p className="text-xs text-[#6B7F7F]">{booking.code}</p>
                                    </td>
                                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                                        {booking.event}
                                    </td>
                                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                                        {booking.tickets}
                                    </td>
                                    <td className="px-4 py-3.5 text-sm font-semibold text-[#071414]">
                                        {booking.total}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <StatusPill status={booking.status} />
                                    </td>
                                    <td className="px-4 py-3.5 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <Button
                                                type="button"
                                                size="sm"
                                                disabled={booking.status !== "Paid"}
                                                onClick={() =>
                                                    handleBookingDecision(booking.id, "Approved")
                                                }
                                                className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739] disabled:opacity-50"
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                disabled={booking.status !== "Paid"}
                                                onClick={() =>
                                                    handleBookingDecision(booking.id, "Cancelled")
                                                }
                                                className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50 disabled:opacity-50"
                                            >
                                                Cancel
                                            </Button>
                                        </div>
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