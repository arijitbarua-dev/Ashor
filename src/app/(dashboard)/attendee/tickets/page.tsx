"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
import { useSession } from "@/lib/auth-client";
import {
  getAttendeeBookingsAction,
  type BookingRecord,
} from "@/lib/actions/dashboard";

type TicketStatus = BookingRecord["status"];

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
  const { data: session } = useSession();
  const [tickets, setTickets] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  useEffect(() => {
    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getAttendeeBookingsAction(session.user.email);
      if (!cancelled) {
        setTickets(data);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [session?.user?.email]);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const q = search.toLowerCase();
      const matchesSearch =
        ticket.eventName.toLowerCase().includes(q) ||
        ticket.code.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "All statuses" || ticket.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tickets, search, statusFilter]);

  const pendingTicket = tickets.find((t) => t.status === "Pending");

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
        {pendingTicket && (
          <div className="mb-5 flex flex-col gap-3 rounded-xl bg-[#fff1ce] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2 text-sm text-[#69420b]">
              <Clock size={16} className="mt-0.5 shrink-0" />
              <p>
                <span className="font-bold">
                  {pendingTicket.eventName} is not paid yet.
                </span>{" "}
                Complete payment to confirm your seats.
              </p>
            </div>

            <Link href={`/events/${pendingTicket.eventId}`}>
              <Button
                size="sm"
                className="w-full rounded-lg bg-[#071111] px-4 text-xs font-semibold text-white hover:bg-gray-800 sm:w-auto"
              >
                Pay ৳{pendingTicket.total.toLocaleString()}
              </Button>
            </Link>
          </div>
        )}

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
              {loading && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-28 text-center text-sm text-gray-500"
                  >
                    Loading your tickets...
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                filteredTickets.map((ticket) => {
                  const actionLabel =
                    ticket.status === "Approved"
                      ? "Open ticket"
                      : ticket.status === "Completed"
                        ? "Receipt"
                        : "View";

                  return (
                    <TableRow
                      key={ticket._id}
                      className="border-[#e7eded] hover:bg-[#fafcfc]"
                    >
                      <TableCell className="px-3 py-2">
                        <div className="flex min-w-[190px] items-center gap-2">
                          {ticket.posterUrl ? (
                            <img
                              src={ticket.posterUrl}
                              alt={ticket.eventName}
                              className="h-10 w-10 shrink-0 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-900">
                              {ticket.eventName.slice(0, 2).toUpperCase()}
                            </div>
                          )}

                          <div>
                            <p className="text-sm font-semibold text-[#101b1b]">
                              {ticket.eventName}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-500">
                              {ticket.eventDate || "Date TBA"}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="min-w-[145px]">
                        <p className="text-sm font-medium text-gray-800">
                          {ticket.ticketsLabel}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {ticket.code}
                        </p>
                      </TableCell>

                      <TableCell>
                        <p className="text-sm font-bold text-[#101b1b]">
                          ৳{ticket.total.toLocaleString()}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {ticket.status === "Cancelled"
                            ? "Refunded"
                            : ticket.status === "Pending"
                              ? "Not paid yet"
                              : "Paid by card"}
                        </p>
                      </TableCell>

                      <TableCell>
                        <StatusBadge status={ticket.status} />
                      </TableCell>

                      <TableCell className="text-right">
                        <Link href={`/attendee/tickets/${ticket._id}`}>
                          <Button
                            size="sm"
                            variant={
                              actionLabel === "Open ticket"
                                ? "default"
                                : "outline"
                            }
                            className={`rounded-lg px-3 text-xs font-semibold ${
                              actionLabel === "Open ticket"
                                ? "bg-[#164b4b] text-white hover:bg-[#103b3b]"
                                : "border-[#aabcbc] bg-white text-gray-900 hover:bg-gray-100"
                            }`}
                          >
                            {actionLabel}
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                })}

              {!loading && filteredTickets.length === 0 && (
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
          {!loading &&
            filteredTickets.map((ticket) => {
              const actionLabel =
                ticket.status === "Approved"
                  ? "Open ticket"
                  : ticket.status === "Completed"
                    ? "Receipt"
                    : "View";

              return (
                <div
                  key={ticket._id}
                  className="rounded-xl border border-[#dce4e4] bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {ticket.posterUrl ? (
                        <img
                          src={ticket.posterUrl}
                          alt={ticket.eventName}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-900">
                          {ticket.eventName.slice(0, 2).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-[#101b1b]">
                          {ticket.eventName}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          {ticket.eventDate || "Date TBA"}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={ticket.status} />
                  </div>

                  <div className="my-4 grid grid-cols-2 gap-3 border-y border-gray-100 py-3">
                    <div>
                      <p className="text-xs text-gray-500">Tickets</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        {ticket.ticketsLabel}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {ticket.code}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Payment</p>
                      <p className="mt-1 text-sm font-bold text-gray-900">
                        ৳{ticket.total.toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {ticket.status === "Pending"
                          ? "Not paid yet"
                          : "Paid by card"}
                      </p>
                    </div>
                  </div>

                  <Link href={`/attendee/tickets/${ticket._id}`}>
                    <Button
                      size="sm"
                      variant={
                        actionLabel === "Open ticket" ? "default" : "outline"
                      }
                      className={`w-full rounded-lg text-sm font-semibold ${
                        actionLabel === "Open ticket"
                          ? "bg-[#164b4b] text-white hover:bg-[#103b3b]"
                          : "border-[#aabcbc] bg-white text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      {actionLabel}
                    </Button>
                  </Link>
                </div>
              );
            })}

          {!loading && filteredTickets.length === 0 && (
            <div className="rounded-xl border bg-white p-8 text-center text-sm text-gray-500">
              No tickets found.
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-5 text-xs text-gray-500">
          Showing {filteredTickets.length} of {tickets.length} bookings
        </p>
      </div>
    </main>
  );
}
