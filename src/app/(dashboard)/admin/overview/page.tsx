"use client";

import Link from "next/link";
import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    EventThumbnail,
    KpiCard,
    StatusPill,
    type EventArtworkKind,
} from "@/app/components/dashboard/overview-shared";

interface MonthlyPayment {
    month: string;
    amount: number;
    label: string;
}

interface CategoryTicket {
    category: string;
    count: number;
    display: string;
}

interface ReviewEventRow {
    id: string;
    name: string;
    organizer: string;
    dateAndCity: string;
    seats: string;
    artwork: EventArtworkKind;
    status: "In review" | "Approved" | "Rejected";
}

const MONTHLY_PAYMENTS: MonthlyPayment[] = [
    { month: "Jul", amount: 640, label: "৳640k" },
    { month: "Aug", amount: 710, label: "৳710k" },
    { month: "Sep", amount: 590, label: "৳590k" },
    { month: "Oct", amount: 960, label: "৳960k" },
    { month: "Nov", amount: 1260, label: "৳1.26M" },
    { month: "Dec", amount: 1620, label: "৳1.62M" },
];

const CATEGORY_TICKETS: CategoryTicket[] = [
    { category: "Concert", count: 2940, display: "2,940" },
    { category: "Festival", count: 2210, display: "2,210" },
    { category: "Conference", count: 1480, display: "1,480" },
    { category: "Sports", count: 1120, display: "1,120" },
    { category: "Workshop", count: 640, display: "640" },
    { category: "Stand-up", count: 540, display: "540" },
];

const INITIAL_REVIEW_EVENTS: ReviewEventRow[] = [
    {
        id: "spring-jam",
        name: "Spring Jam",
        organizer: "Northbound Live",
        dateAndCity: "26 Feb 2027, Dhaka",
        seats: "1,500",
        artwork: "spring-jam",
        status: "In review",
    },
    {
        id: "block-print-sunday",
        name: "Block Print Sunday",
        organizer: "Mati Studio",
        dateAndCity: "14 Feb 2027, Dhaka",
        seats: "24",
        artwork: "clay-pot",
        status: "In review",
    },
    {
        id: "harbour-shorts",
        name: "Harbour Shorts",
        organizer: "Cine Commons",
        dateAndCity: "20 Feb 2027, Chattogram",
        seats: "180",
        artwork: "harbour-shorts",
        status: "In review",
    },
];

export default function AdminOverviewPage() {
    const [events, setEvents] = useState<ReviewEventRow[]>(INITIAL_REVIEW_EVENTS);
    const [exported, setExported] = useState(false);

    const maxMonthlyAmount = Math.max(...MONTHLY_PAYMENTS.map((item) => item.amount));
    const maxCategoryCount = Math.max(...CATEGORY_TICKETS.map((item) => item.count));
    const pendingCount = events.filter((e) => e.status === "In review").length;

    const handleDecision = (id: string, nextStatus: "Approved" | "Rejected") => {
        setEvents((prev) =>
            prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
        );
    };

    const handleExportReport = () => {
        const csvRows = [
            ["Month", "Payments (BDT thousands)"],
            ...MONTHLY_PAYMENTS.map((m) => [m.month, String(m.amount)]),
        ];
        const csv = csvRows.map((r) => r.join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "ashor-platform-report-2026.csv";
        link.click();
        URL.revokeObjectURL(url);
        setExported(true);
        setTimeout(() => setExported(false), 2000);
    };

    return (
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
                        Platform overview
                    </h1>
                    <p className="mt-1 text-sm text-[#5F7373]">
                        Everything on Ashor, across all organizers.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    onClick={handleExportReport}
                    className="h-10 w-fit gap-2 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
                >
                    <Download className="h-4 w-4" />
                    {exported ? "Exported" : "Export report"}
                </Button>
            </div>

            {/* KPI CARDS */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <KpiCard
                    label="Payments received"
                    value="৳5.78M"
                    subtext="July to December 2026"
                />
                <KpiCard
                    label="Tickets sold"
                    value="8,930"
                    subtext="Across 46 events"
                />
                <KpiCard
                    label="Users"
                    value="1,284"
                    subtext="1,213 attendees, 68 organizers, 3 admins"
                />
                <KpiCard
                    label="Events to review"
                    value={String(pendingCount)}
                    subtext="Oldest sent 2 days ago"
                />
            </div>

            {/* CHARTS ROW */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* PAYMENTS BY MONTH */}
                <div className="rounded-xl border border-[#E5ECEC] bg-white p-5 lg:col-span-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-semibold text-[#071414]">
                            Payments by month
                        </h2>
                        <span className="text-xs font-medium text-[#6B7F7F]">2026</span>
                    </div>

                    <div className="mt-6 flex h-52 items-end justify-between gap-3 border-b border-[#E5ECEC] px-2 pt-6 sm:gap-6 sm:px-6">
                        {MONTHLY_PAYMENTS.map((item) => {
                            const heightPct = Math.round((item.amount / maxMonthlyAmount) * 100);
                            return (
                                <div
                                    key={item.month}
                                    className="flex h-full flex-1 flex-col items-center justify-end"
                                >
                                    <span className="mb-1.5 text-[11px] font-semibold text-[#071414] sm:text-xs">
                                        {item.label}
                                    </span>
                                    <div
                                        style={{ height: `${Math.max(heightPct, 14)}%` }}
                                        className="w-full max-w-[44px] rounded-t-md bg-[#12494B] transition-all"
                                    />
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-2.5 flex justify-between gap-3 px-2 sm:gap-6 sm:px-6">
                        {MONTHLY_PAYMENTS.map((item) => (
                            <span
                                key={item.month}
                                className="flex-1 text-center text-xs text-[#6B7F7F]"
                            >
                                {item.month}
                            </span>
                        ))}
                    </div>
                </div>

                {/* TICKETS SOLD BY CATEGORY */}
                <div className="rounded-xl border border-[#E5ECEC] bg-white p-5">
                    <h2 className="text-base font-semibold text-[#071414]">
                        Tickets sold by category
                    </h2>

                    <div className="mt-5 space-y-4">
                        {CATEGORY_TICKETS.map((item) => {
                            const widthPct = Math.round((item.count / maxCategoryCount) * 100);
                            return (
                                <div key={item.category}>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-medium text-[#071414]">
                                            {item.category}
                                        </span>
                                        <span className="font-semibold text-[#071414]">
                                            {item.display}
                                        </span>
                                    </div>
                                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EEF3F3]">
                                        <div
                                            style={{ width: `${widthPct}%` }}
                                            className="h-full rounded-full bg-[#12494B]"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* EVENTS TO REVIEW TABLE */}
            <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-[#071414]">
                        Events to review
                    </h2>
                    <Link
                        href="/admin/events"
                        className="text-xs font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
                    >
                        All events
                    </Link>
                </div>

                <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC]">
                    <table className="w-full min-w-[640px] border-collapse text-left">
                        <thead>
                            <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
                                <th className="px-4 py-3 font-medium">Event</th>
                                <th className="px-4 py-3 font-medium">Date and city</th>
                                <th className="px-4 py-3 font-medium">Seats</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 text-right font-medium" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5ECEC] text-sm">
                            {events.map((event) => (
                                <tr key={event.id} className="bg-white hover:bg-[#FAFDFD]">
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <EventThumbnail kind={event.artwork} />
                                            <div>
                                                <p className="font-semibold text-[#071414]">{event.name}</p>
                                                <p className="text-xs text-[#6B7F7F]">{event.organizer}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                                        {event.dateAndCity}
                                    </td>
                                    <td className="px-4 py-3.5 text-sm font-medium text-[#071414]">
                                        {event.seats}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <StatusPill status={event.status} />
                                    </td>
                                    <td className="px-4 py-3.5 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <Button
                                                type="button"
                                                size="sm"
                                                disabled={event.status !== "In review"}
                                                onClick={() => handleDecision(event.id, "Approved")}
                                                className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739] disabled:opacity-50"
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                disabled={event.status !== "In review"}
                                                onClick={() => handleDecision(event.id, "Rejected")}
                                                className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50 disabled:opacity-50"
                                            >
                                                Reject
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