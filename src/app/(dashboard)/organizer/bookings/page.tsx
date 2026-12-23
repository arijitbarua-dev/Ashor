"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusPill } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";

type BookingStatus = "Paid" | "Approved" | "Pending" | "Cancelled" | "Completed";

interface BookingItem {
    id: string;
    attendee: string;
    code: string;
    ticketCode: string;
    event: string;
    tickets: string;
    total: string;
    status: BookingStatus;
}

const INITIAL_BOOKINGS: BookingItem[] = [
    {
        id: "ASH-20419",
        attendee: "Nusrat Jahan",
        code: "ASH-20419",
        ticketCode: "8P4XR",
        event: "Winter Frequencies",
        tickets: "2 × Front standing",
        total: "৳4,080",
        status: "Paid",
    },
    {
        id: "ASH-20418",
        attendee: "Imran Hossain",
        code: "ASH-20418",
        ticketCode: "3M9KL",
        event: "Winter Frequencies",
        tickets: "4 × General",
        total: "৳4,960",
        status: "Paid",
    },
    {
        id: "ASH-20415",
        attendee: "Sadia Islam",
        code: "ASH-20415",
        ticketCode: "5T2VN",
        event: "Short Reel Festival",
        tickets: "1 × Day pass",
        total: "৳340",
        status: "Paid",
    },
    {
        id: "ASH-20411",
        attendee: "Arif Chowdhury",
        code: "ASH-20411",
        ticketCode: "7KQ2M",
        event: "Winter Frequencies",
        tickets: "1 × Deck seat",
        total: "৳3,540",
        status: "Approved",
    },
    {
        id: "ASH-20402",
        attendee: "Nusrat Jahan",
        code: "ASH-20402",
        ticketCode: "9W1JP",
        event: "Short Reel Festival",
        tickets: "2 × Day pass",
        total: "৳680",
        status: "Pending",
    },
    {
        id: "ASH-20398",
        attendee: "Mitu Barua",
        code: "ASH-20398",
        ticketCode: "4C6ZD",
        event: "Lantern Qawwali Night",
        tickets: "2 × General",
        total: "৳1,980",
        status: "Approved",
    },
    {
        id: "ASH-20391",
        attendee: "Rakib Hasan",
        code: "ASH-20391",
        ticketCode: "2H8QF",
        event: "Lantern Qawwali Night",
        tickets: "3 × General",
        total: "৳2,970",
        status: "Cancelled",
    },
];

const EVENT_OPTIONS = [
    "All events",
    "Winter Frequencies",
    "Short Reel Festival",
    "Lantern Qawwali Night",
];

const STATUS_OPTIONS = [
    "All statuses",
    "Paid",
    "Approved",
    "Pending",
    "Cancelled",
    "Completed",
];

export default function BookingsPage() {
    const [bookings, setBookings] = useState<BookingItem[]>(INITIAL_BOOKINGS);
    const [ticketCode, setTicketCode] = useState("");
    const [checkInMessage, setCheckInMessage] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [eventFilter, setEventFilter] = useState("All events");
    const [statusFilter, setStatusFilter] = useState("All statuses");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredBookings = useMemo(() => {
        const q = search.trim().toLowerCase();
        return bookings.filter((b) => {
            const matchesSearch =
                !q ||
                b.attendee.toLowerCase().includes(q) ||
                b.code.toLowerCase().includes(q);
            const matchesEvent =
                eventFilter === "All events" || b.event === eventFilter;
            const matchesStatus =
                statusFilter === "All statuses" || b.status === statusFilter;
            return matchesSearch && matchesEvent && matchesStatus;
        });
    }, [bookings, search, eventFilter, statusFilter]);

    const handleStatusChange = (id: string, nextStatus: BookingStatus) => {
        setBookings((prev) =>
            prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
        );
    };

    const handleCheckInSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const normalized = ticketCode.trim().toUpperCase();
        if (!normalized) return;

        const match = bookings.find(
            (b) =>
                b.ticketCode.toUpperCase() === normalized ||
                b.code.toUpperCase() === normalized
        );

        if (!match) {
            setCheckInMessage(`No active booking found for code "${normalized}".`);
            return;
        }

        handleStatusChange(match.id, "Completed");
        setCheckInMessage(
            `Checked in ${match.attendee} (${match.code}). Status is now Completed.`
        );
        setTicketCode("");
    };

    const handleExportCsv = () => {
        const header = ["Booking ID", "Attendee", "Event", "Tickets", "Total", "Status"];
        const rows = filteredBookings.map((b) => [
            b.code,
            b.attendee,
            b.event,
            b.tickets,
            b.total,
            b.status,
        ]);
        const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ashor-bookings.csv";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
                        Bookings
                    </h1>
                    <p className="mt-1 text-sm text-[#5F7373]">
                        Approve paid bookings and check people in at the gate.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    onClick={handleExportCsv}
                    className="h-10 w-fit gap-2 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
                >
                    <Download className="h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            {/* CHECK SOMEONE IN BANNER */}
            <div className="mt-6 rounded-xl bg-[#12494B] p-5 text-white sm:px-6 sm:py-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-md">
                        <h2 className="text-base font-bold text-white">Check someone in</h2>
                        <p className="mt-1 text-xs leading-relaxed text-white/80">
                            Scan the QR ticket or type its 5-character code. The booking
                            becomes Completed and the code stops working.
                        </p>
                    </div>

                    <form onSubmit={handleCheckInSubmit} className="w-full lg:w-auto">
                        <label
                            htmlFor="ticket-code"
                            className="mb-1.5 block text-xs font-semibold text-white"
                        >
                            Ticket code
                        </label>
                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                            <Input
                                id="ticket-code"
                                value={ticketCode}
                                onChange={(e) => setTicketCode(e.target.value)}
                                placeholder="7KQ2M"
                                className="h-10 w-full rounded-lg border-0 bg-white px-3.5 text-sm text-[#071414] placeholder:text-[#8FA3A3] focus-visible:ring-[#A9DF32] sm:w-80"
                            />
                            <Button
                                type="submit"
                                className="h-10 shrink-0 rounded-lg bg-[#A9DF32] px-5 text-sm font-semibold text-[#071414] hover:bg-[#98CE25]"
                            >
                                Check in
                            </Button>
                        </div>
                    </form>
                </div>

                {checkInMessage && (
                    <p className="mt-3 text-xs font-medium text-[#DDF69A]">
                        {checkInMessage}
                    </p>
                )}
            </div>

            {/* SEARCH & FILTERS */}
            <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7F7F]" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or booking ID"
                        className="h-10 rounded-lg border-[#D5E0E0] bg-white pl-10 text-sm text-[#071414] placeholder:text-[#7E9292] focus-visible:ring-[#12494B]"
                    />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative">
                        <select
                            aria-label="Filter by event"
                            value={eventFilter}
                            onChange={(e) => setEventFilter(e.target.value)}
                            className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-44"
                        >
                            {EVENT_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
                    </div>

                    <div className="relative">
                        <select
                            aria-label="Filter by status"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-40"
                        >
                            {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
                    </div>
                </div>
            </div>

            {/* BOOKINGS TABLE */}
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC] bg-white">
                <table className="w-full min-w-[700px] border-collapse text-left">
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
                        {filteredBookings.map((booking) => (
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
                                    {booking.status === "Paid" && (
                                        <div className="inline-flex items-center gap-2">
                                            <Button
                                                type="button"
                                                size="sm"
                                                onClick={() => handleStatusChange(booking.id, "Approved")}
                                                className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleStatusChange(booking.id, "Cancelled")}
                                                className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50"
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    )}
                                    {booking.status === "Approved" && (
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() => handleStatusChange(booking.id, "Completed")}
                                            className="h-8 rounded-lg bg-[#A9DF32] px-3.5 text-xs font-semibold text-[#071414] hover:bg-[#98CE25]"
                                        >
                                            Check in
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}

                        {filteredBookings.length === 0 && (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                                >
                                    No bookings match your search or filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* FOOTER PAGINATION */}
            <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="text-xs text-[#5F7373]">
                    Showing 1 to {filteredBookings.length} of 412 bookings
                </p>

                <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((page) => (
                        <button
                            key={page}
                            type="button"
                            onClick={() => setCurrentPage(page)}
                            className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold transition-colors cursor-pointer",
                                currentPage === page
                                    ? "border-[#12494B] bg-[#12494B] text-white"
                                    : "border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50"
                            )}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
                        className="flex h-9 items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50 cursor-pointer"
                    >
                        Next
                        <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
