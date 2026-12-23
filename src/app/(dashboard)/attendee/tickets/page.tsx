
"use client";

import { useState } from "react";
import {
  Clock,
  Search,
  Check,
  X,
  CreditCard,
  Ticket,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type TicketStatus =
  | "Paid"
  | "Pending"
  | "Approved"
  | "Completed"
  | "Cancelled";

type TicketItem = {
  id: number;
  event: string;
  date: string;
  tickets: string;
  bookingId: string;
  payment: string;
  paymentStatus: string;
  status: TicketStatus;
  action: string;
  icon: string;
  iconStyle: string;
};

const initialTickets: TicketItem[] = [
  {
    id: 1,
    event: "Winter Frequencies",
    date: "15 Jan 2027",
    tickets: "2 × Front standing",
    bookingId: "ASH-20419",
    payment: "৳4,080",
    paymentStatus: "Paid by card",
    status: "Paid",
    action: "View",
    icon: "🌈",
    iconStyle: "bg-emerald-100",
  },
  {
    id: 2,
    event: "Short Reel Festival",
    date: "29 Jan 2027",
    tickets: "2 × Day pass",
    bookingId: "ASH-20402",
    payment: "৳680",
    paymentStatus: "Not paid yet",
    status: "Pending",
    action: "Pay now",
    icon: "🎬",
    iconStyle: "bg-lime-100",
  },
  {
    id: 3,
    event: "First Pot: clay workshop",
    date: "9 Jan 2027",
    tickets: "1 × Wheel seat",
    bookingId: "ASH-20377",
    payment: "৳1,840",
    paymentStatus: "Paid by card",
    status: "Approved",
    action: "Open ticket",
    icon: "🏺",
    iconStyle: "bg-sky-100",
  },
  {
    id: 4,
    event: "Old Town Laughs",
    date: "14 Nov 2026",
    tickets: "1 × General",
    bookingId: "ASH-19866",
    payment: "৳540",
    paymentStatus: "Paid by card",
    status: "Completed",
    action: "Receipt",
    icon: "🎭",
    iconStyle: "bg-amber-100",
  },
  {
    id: 5,
    event: "Old Town Food Trail",
    date: "4 Dec 2026",
    tickets: "2 × Trail pass",
    bookingId: "ASH-19720",
    payment: "৳1,480",
    paymentStatus: "Refunded",
    status: "Cancelled",
    action: "Receipt",
    icon: "🍕",
    iconStyle: "bg-yellow-100",
  },
];

const statusStyles: Record<TicketStatus, string> = {
  Paid: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  Pending: "bg-amber-100 text-amber-900 hover:bg-amber-100",
  Approved: "bg-lime-100 text-lime-900 hover:bg-lime-100",
  Completed: "bg-teal-900 text-white hover:bg-teal-900",
  Cancelled: "bg-red-100 text-red-800 hover:bg-red-100",
};

function StatusBadge({ status }: { status: TicketStatus }) {
  const icons = {
    Paid: <CreditCard size={12} />,
    Pending: <Clock size={12} />,
    Approved: <Check size={12} />,
    Completed: <Ticket size={12} />,
    Cancelled: <X size={12} />,
  };

  return (
    <Badge
      className={`rounded-full border-0 px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {icons[status]}
      {status}
    </Badge>
  );
}

export default function TicketsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  const filteredTickets = initialTickets.filter((ticket) => {
    const matchesSearch =
      ticket.event.toLowerCase().includes(search.toLowerCase()) ||
      ticket.bookingId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All statuses" ||
      ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <main className="min-h-screen bg-[#f1f5f4] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">

        {/* Page heading */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[#101b1b] sm:text-3xl">
            My tickets
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Every booking, with its payment and status.
          </p>
        </div>

        {/* Payment reminder */}
        <div className="mb-5 flex flex-col gap-3 rounded-xl bg-[#fff1ce] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-sm text-[#69420b]">
            <Clock size={16} className="mt-0.5 shrink-0" />
            <p>
              <span className="font-bold">
                Short Reel Festival is not paid yet.
              </span>{" "}
              We hold your 2 seats for another 6:18.
            </p>
          </div>

          <Button
            size="sm"
            className="w-full rounded-lg bg-[#071111] px-4 text-xs font-semibold text-white hover:bg-gray-800 sm:w-auto"
          >
            Pay ৳680
          </Button>
        </div>

        {/* Search and filter */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by event or booking ID"
              className="h-11 rounded-lg border-[#b8c9c9] bg-white pl-9 text-sm text-gray-900 placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-teal-800"
            />
          </div>

          <div className="relative w-full sm:w-[160px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-[#b8c9c9] bg-white px-3 pr-9 text-sm text-gray-900 outline-none focus:border-teal-800 focus:ring-1 focus:ring-teal-800"
            >
              <option>All statuses</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-700"
            />
          </div>
        </div>

        {/* Desktop and tablet table */}
        <div className="hidden overflow-hidden rounded-xl border border-[#dce4e4] bg-white md:block">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#f7f9f9] hover:bg-[#f7f9f9]">
                <TableHead className="h-11 px-4 text-xs font-semibold text-gray-600">
                  Event
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-600">
                  Tickets
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-600">
                  Payment
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-600">
                  Status
                </TableHead>
                <TableHead className="text-right text-xs font-semibold text-gray-600">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredTickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  className="border-[#e7eded] hover:bg-[#fafcfc]"
                >
                  {/* Event */}
                  <TableCell className="px-3 py-2">
                    <div className="flex min-w-[190px] items-center gap-2">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${ticket.iconStyle}`}
                      >
                        {ticket.icon}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#101b1b]">
                          {ticket.event}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {ticket.date}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* Tickets */}
                  <TableCell className="min-w-[145px]">
                    <p className="text-sm font-medium text-gray-800">
                      {ticket.tickets}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {ticket.bookingId}
                    </p>
                  </TableCell>

                  {/* Payment */}
                  <TableCell>
                    <p className="text-sm font-bold text-[#101b1b]">
                      {ticket.payment}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {ticket.paymentStatus}
                    </p>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <StatusBadge status={ticket.status} />
                  </TableCell>

                  {/* Action */}
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant={
                        ticket.action === "Pay now" ||
                        ticket.action === "Open ticket"
                          ? "default"
                          : "outline"
                      }
                      className={`rounded-lg px-3 text-xs font-semibold ${
                        ticket.action === "Pay now"
                          ? "bg-lime-400 text-black hover:bg-lime-500"
                          : ticket.action === "Open ticket"
                            ? "bg-[#164b4b] text-white hover:bg-[#103b3b]"
                            : "border-[#aabcbc] bg-white text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      {ticket.action}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {filteredTickets.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-28 text-center text-sm text-gray-500"
                  >
                    No tickets found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Mobile ticket cards */}
        <div className="grid gap-3 md:hidden">
          {filteredTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="rounded-xl border border-[#dce4e4] bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-2xl ${ticket.iconStyle}`}
                  >
                    {ticket.icon}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#101b1b]">
                      {ticket.event}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {ticket.date}
                    </p>
                  </div>
                </div>

                <StatusBadge status={ticket.status} />
              </div>

              <div className="my-4 grid grid-cols-2 gap-3 border-y border-gray-100 py-3">
                <div>
                  <p className="text-xs text-gray-500">Tickets</p>
                  <p className="mt-1 text-sm font-medium text-gray-900">
                    {ticket.tickets}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {ticket.bookingId}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment</p>
                  <p className="mt-1 text-sm font-bold text-gray-900">
                    {ticket.payment}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {ticket.paymentStatus}
                  </p>
                </div>
              </div>

              <Button
                size="sm"
                variant={
                  ticket.action === "Pay now" ||
                  ticket.action === "Open ticket"
                    ? "default"
                    : "outline"
                }
                className={`w-full rounded-lg text-sm font-semibold ${
                  ticket.action === "Pay now"
                    ? "bg-lime-400 text-black hover:bg-lime-500"
                    : ticket.action === "Open ticket"
                      ? "bg-[#164b4b] text-white hover:bg-[#103b3b]"
                      : "border-[#aabcbc] bg-white text-gray-900 hover:bg-gray-100"
                }`}
              >
                {ticket.action}
              </Button>
            </div>
          ))}

          {filteredTickets.length === 0 && (
            <div className="rounded-xl border bg-white p-8 text-center text-sm text-gray-500">
              No tickets found.
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-5 text-xs text-gray-500">
          Showing {filteredTickets.length} of {initialTickets.length} bookings
        </p>
      </div>
    </main>
  );
}