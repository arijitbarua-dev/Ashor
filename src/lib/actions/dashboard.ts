"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "./api";
import type { EventRecord } from "./events";

export interface AdminOverviewData {
  stats: {
    paymentsReceived: number;
    ticketsSold: number;
    totalEvents: number;
    totalUsers: number;
    attendeesCount: number;
    organizersCount: number;
    adminsCount: number;
    eventsToReviewCount: number;
    totalBookings: number;
  };
  monthlyPayments: { month: string; amount: number }[];
  categoryTickets: { category: string; count: number }[];
  reviewEvents: EventRecord[];
}

export interface AdminUserRecord {
  _id: string;
  name: string;
  email: string;
  image?: string;
  mobile?: string;
  role: "attendee" | "organizer" | "admin";
  activity: string;
  createdAt?: string;
  status: "Active" | "Blocked";
}

export interface AdminUsersResponse {
  users: AdminUserRecord[];
  stats: {
    attendees: number;
    organizers: number;
    admins: number;
    blocked: number;
    total: number;
  };
}

export interface BookingRecord {
  _id: string;
  code: string;
  ticketCode: string;
  eventId: string;
  eventName: string;
  eventDate?: string;
  eventStarts?: string;
  eventVenue?: string;
  eventCity?: string;
  posterUrl?: string;
  organizerName?: string;
  organizerEmail: string;
  attendeeName: string;
  attendeeEmail: string;
  tierId: string;
  tierName: string;
  quantity: number;
  ticketsLabel: string;
  subtotal?: number;
  serviceFee?: number;
  total: number;
  status: "Paid" | "Approved" | "Pending" | "Cancelled" | "Completed";
  createdAt?: string;
}

export interface AttendeeOverviewData {
  stats: {
    upcomingBookingsCount: number;
    totalTickets: number;
    totalSpent: number;
    eventsAttendedCount: number;
  };
  featuredBooking: BookingRecord | null;
  recentBookings: BookingRecord[];
}

export interface PaymentRecord {
  _id: string;
  bookingCode: string;
  paymentId: string;
  attendeeName: string;
  eventName: string;
  amount: number;
  stripeStatus: "Succeeded" | "Failed" | "Incomplete" | "Refunded";
  bookingStatus: "Paid" | "Cancelled" | "Approved" | "Pending";
  createdAt?: string;
}

export interface AdminPaymentsResponse {
  payments: PaymentRecord[];
  stats: {
    receivedTotal: number;
    receivedCount: number;
    refundedTotal: number;
    refundedCount: number;
    failedCount: number;
  };
}

export interface OrganizerOverviewData {
  stats: {
    ticketRevenue: number;
    liveEventsCount: number;
    ticketsSold: number;
    seatsOpen: number;
    totalSeats: number;
    waitingCount: number;
  };
  dailySales: { day: string; count: number }[];
  seatsByEvent: {
    id: string;
    event: string;
    totalSeats: number;
    soldSeats: number;
    remainingSeats: number;
    status: string;
  }[];
  bookingsToApprove: BookingRecord[];
}

export async function getAdminOverviewAction(): Promise<AdminOverviewData | null> {
  try {
    return await apiFetch<AdminOverviewData>("/admin/overview");
  } catch {
    return null;
  }
}

export async function getAdminUsersAction(params?: {
  search?: string;
  role?: string;
  status?: string;
}): Promise<AdminUsersResponse> {
  try {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.role) qs.set("role", params.role);
    if (params?.status) qs.set("status", params.status);
    return await apiFetch<AdminUsersResponse>(`/users?${qs.toString()}`);
  } catch {
    return {
      users: [],
      stats: { attendees: 0, organizers: 0, admins: 0, blocked: 0, total: 0 },
    };
  }
}

export async function updateAdminUserAction(
  id: string,
  payload: { role?: string; status?: "Active" | "Blocked" }
): Promise<{ data?: AdminUserRecord; error?: string }> {
  try {
    const data = await apiFetch<AdminUserRecord>(`/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    revalidatePath("/admin/users");
    revalidatePath("/admin/overview");
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update user" };
  }
}

export async function getAdminPaymentsAction(params?: {
  search?: string;
  stripeStatus?: string;
}): Promise<AdminPaymentsResponse> {
  try {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.stripeStatus) qs.set("stripeStatus", params.stripeStatus);
    return await apiFetch<AdminPaymentsResponse>(`/payments?${qs.toString()}`);
  } catch {
    return {
      payments: [],
      stats: {
        receivedTotal: 0,
        receivedCount: 0,
        refundedTotal: 0,
        refundedCount: 0,
        failedCount: 0,
      },
    };
  }
}

export async function getOrganizerOverviewAction(
  organizerEmail?: string
): Promise<OrganizerOverviewData | null> {
  try {
    const qs = new URLSearchParams();
    if (organizerEmail) qs.set("organizerEmail", organizerEmail);
    return await apiFetch<OrganizerOverviewData>(
      `/organizer/overview?${qs.toString()}`
    );
  } catch {
    return null;
  }
}

export async function getOrganizerBookingsAction(params?: {
  organizerEmail?: string;
  search?: string;
  event?: string;
  status?: string;
}): Promise<BookingRecord[]> {
  try {
    const qs = new URLSearchParams();
    if (params?.organizerEmail) qs.set("organizerEmail", params.organizerEmail);
    if (params?.search) qs.set("search", params.search);
    if (params?.event) qs.set("event", params.event);
    if (params?.status) qs.set("status", params.status);
    return await apiFetch<BookingRecord[]>(`/bookings?${qs.toString()}`);
  } catch {
    return [];
  }
}

export async function updateBookingStatusAction(
  id: string,
  status: BookingRecord["status"]
): Promise<{ data?: BookingRecord; error?: string }> {
  try {
    const data = await apiFetch<BookingRecord>(`/bookings/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    revalidatePath("/organizer/bookings");
    revalidatePath("/organizer/overview");
    revalidatePath("/admin/payments");
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update booking" };
  }
}

export async function checkInBookingAction(
  ticketCode: string
): Promise<{ data?: BookingRecord; error?: string }> {
  try {
    const data = await apiFetch<BookingRecord>("/bookings/check-in", {
      method: "POST",
      body: JSON.stringify({ ticketCode }),
    });
    revalidatePath("/organizer/bookings");
    revalidatePath("/organizer/overview");
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Check-in failed" };
  }
}

export async function createBookingAction(payload: {
  eventId: string;
  tierId: string;
  quantity: number;
  attendeeName: string;
  attendeeEmail: string;
}): Promise<{ data?: BookingRecord; error?: string }> {
  try {
    const data = await apiFetch<BookingRecord>("/bookings", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    revalidatePath(`/events/${payload.eventId}`);
    revalidatePath("/events");
    revalidatePath("/organizer/bookings");
    revalidatePath("/organizer/overview");
    revalidatePath("/admin/payments");
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create booking" };
  }
}

export async function checkExistingBookingAction(
  eventId: string,
  attendeeEmail?: string
): Promise<{ booked: boolean; booking?: BookingRecord | null }> {
  if (!eventId || !attendeeEmail) return { booked: false };
  try {
    return await apiFetch<{ booked: boolean; booking?: BookingRecord | null }>(
      `/bookings/check-existing?eventId=${encodeURIComponent(
        eventId
      )}&attendeeEmail=${encodeURIComponent(attendeeEmail)}`
    );
  } catch {
    return { booked: false };
  }
}

export async function getAttendeeOverviewAction(
  attendeeEmail?: string
): Promise<AttendeeOverviewData | null> {
  if (!attendeeEmail) return null;
  try {
    return await apiFetch<AttendeeOverviewData>(
      `/attendee/overview?attendeeEmail=${encodeURIComponent(attendeeEmail)}`
    );
  } catch {
    return null;
  }
}

export async function getAttendeeBookingsAction(
  attendeeEmail?: string
): Promise<BookingRecord[]> {
  if (!attendeeEmail) return [];
  try {
    return await apiFetch<BookingRecord[]>(
      `/bookings?attendeeEmail=${encodeURIComponent(attendeeEmail)}`
    );
  } catch {
    return [];
  }
}

export async function getBookingByIdAction(
  id: string
): Promise<BookingRecord | null> {
  if (!id) return null;
  try {
    return await apiFetch<BookingRecord>(`/bookings/${encodeURIComponent(id)}`);
  } catch {
    return null;
  }
}