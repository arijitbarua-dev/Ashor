"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "./api";

export interface EventTier {
  id: string;
  name: string;
  price: number;
  seats: number;
  sold: number;
  description?: string;
}

export interface EventRecord {
  _id: string;
  name: string;
  category: string;
  date: string;
  starts: string;
  venue: string;
  city: string;
  description: string;
  posterUrl: string;
  tiers: EventTier[];
  organizerName: string;
  organizerEmail: string;
  status: "In review" | "Live" | "Sold out" | "Rejected" | "Taken down" | "Draft";
  totalSeats: number;
  soldSeats: number;
  remainingSeats: number;
  minPrice: number;
  createdAt?: string;
  publishedAt?: string;
}

export async function getApprovedEventsAction(params?: {
  search?: string;
  category?: string;
  city?: string;
  sort?: string;
  hideSoldOut?: boolean;
  upcomingOnly?: boolean;
  limit?: number;
}): Promise<EventRecord[]> {
  try {
    const qs = new URLSearchParams({ publicOnly: "true" });
    if (params?.search) qs.set("search", params.search);
    if (params?.category && params.category !== "All categories") {
      qs.set("category", params.category);
    }
    if (params?.city && params.city !== "All cities") {
      qs.set("city", params.city);
    }
    if (params?.sort) qs.set("sort", params.sort);
    if (params?.hideSoldOut) qs.set("hideSoldOut", "true");
    if (params?.upcomingOnly) qs.set("upcomingOnly", "true");
    if (params?.limit) qs.set("limit", String(params.limit));

    return await apiFetch<EventRecord[]>(`/events?${qs.toString()}`);
  } catch {
    return [];
  }
}

export async function getApprovedEventByIdAction(
  id: string
): Promise<EventRecord | null> {
  try {
    return await apiFetch<EventRecord>(`/events/${id}?publicOnly=true`);
  } catch {
    return null;
  }
}

export async function getEventByIdAction(
  id: string
): Promise<EventRecord | null> {
  try {
    return await apiFetch<EventRecord>(`/events/${id}`);
  } catch {
    return null;
  }
}

export async function getOrganizerEventsAction(
  organizerEmail?: string
): Promise<EventRecord[]> {
  try {
    const qs = new URLSearchParams();
    if (organizerEmail) qs.set("organizerEmail", organizerEmail);
    return await apiFetch<EventRecord[]>(`/events?${qs.toString()}`);
  } catch {
    return [];
  }
}

export async function getAdminEventsAction(params?: {
  search?: string;
  category?: string;
  status?: string;
}): Promise<EventRecord[]> {
  try {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.category && params.category !== "All categories") {
      qs.set("category", params.category);
    }
    if (params?.status && params.status !== "All statuses") {
      qs.set("status", params.status);
    }
    return await apiFetch<EventRecord[]>(`/events?${qs.toString()}`);
  } catch {
    return [];
  }
}

export async function createEventAction(payload: {
  name: string;
  category: string;
  date: string;
  starts: string;
  venue: string;
  city: string;
  description: string;
  posterUrl: string;
  tiers: { id: string; name: string; price: number; seats: number }[];
  organizerName: string;
  organizerEmail: string;
}): Promise<{ data?: EventRecord; error?: string }> {
  try {
    const data = await apiFetch<EventRecord>("/events", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    revalidatePath("/organizer/events");
    revalidatePath("/organizer/overview");
    revalidatePath("/admin/events");
    revalidatePath("/admin/overview");
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create event" };
  }
}

export async function updateEventAction(
  id: string,
  payload: Partial<{
    name: string;
    category: string;
    date: string;
    starts: string;
    venue: string;
    city: string;
    description: string;
    posterUrl: string;
    status: string;
    tiers: { id: string; name: string; price: number; seats: number; sold?: number }[];
  }>
): Promise<{ data?: EventRecord; error?: string }> {
  try {
    const data = await apiFetch<EventRecord>(`/events/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    revalidatePath("/organizer/events");
    revalidatePath("/organizer/overview");
    revalidatePath("/admin/events");
    revalidatePath("/admin/overview");
    revalidatePath("/events");
    revalidatePath(`/events/${id}`);
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update event" };
  }
}

export async function deleteEventAction(
  id: string
): Promise<{ deleted?: boolean; error?: string }> {
  try {
    await apiFetch<{ deleted: boolean }>(`/events/${id}`, {
      method: "DELETE",
    });
    revalidatePath("/organizer/events");
    revalidatePath("/organizer/overview");
    revalidatePath("/admin/events");
    revalidatePath("/admin/overview");
    return { deleted: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to delete event" };
  }
}