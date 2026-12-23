"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ChevronDown,
  Image as ImageIcon,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import { uploadPosterToImgbb } from "@/lib/actions/upload";
import {
  createEventAction,
  getEventByIdAction,
  updateEventAction,
} from "@/lib/actions/events";

export interface TicketTier {
  id: string;
  name: string;
  price: string;
  seats: string;
  sold: number;
}

interface EventFormProps {
  mode: "edit" | "create";
  eventId?: string;
}

const CATEGORIES = [
  "Concert",
  "Festival",
  "Conference",
  "Sports",
  "Workshop",
  "Stand-up",
];

const CITIES = ["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"];

const CREATE_INITIAL_TIERS: TicketTier[] = [
  {
    id: "tier-new-1",
    name: "General admission",
    price: "500",
    seats: "100",
    sold: 0,
  },
];

export function EventForm({ mode, eventId }: EventFormProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEdit = mode === "edit";

  const [loadingEvent, setLoadingEvent] = useState(isEdit && Boolean(eventId));
  const [submitting, setSubmitting] = useState(false);
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const [eventName, setEventName] = useState("");
  const [category, setCategory] = useState("Concert");
  const [date, setDate] = useState("");
  const [starts, setStarts] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [description, setDescription] = useState("");
  const [tiers, setTiers] = useState<TicketTier[]>(
    isEdit ? [] : CREATE_INITIAL_TIERS
  );
  const [posterUrl, setPosterUrl] = useState("");
  const [posterName, setPosterName] = useState<string | null>(null);

  useEffect(() => {
    if (!isEdit || !eventId) {
      setLoadingEvent(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoadingEvent(true);
      const ev = await getEventByIdAction(eventId);
      if (cancelled) return;
      if (!ev) {
        setError("Event not found.");
        setLoadingEvent(false);
        return;
      }
      setEventName(ev.name);
      setCategory(ev.category || "Concert");
      setDate(ev.date || "");
      setStarts(ev.starts || "");
      setVenue(ev.venue || "");
      setCity(ev.city || "Dhaka");
      setDescription(ev.description || "");
      setPosterUrl(ev.posterUrl || "");
      setTiers(
        ev.tiers?.length
          ? ev.tiers.map((t) => ({
              id: t.id,
              name: t.name,
              price: String(t.price),
              seats: String(t.seats),
              sold: Number(t.sold) || 0,
            }))
          : CREATE_INITIAL_TIERS
      );
      setLoadingEvent(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [isEdit, eventId]);

  const hasSeatError = tiers.some((tier) => {
    const parsedSeats = Number(tier.seats);
    return Number.isNaN(parsedSeats) || parsedSeats < tier.sold;
  });

  const handleTierChange = (
    id: string,
    field: "name" | "price" | "seats",
    value: string
  ) => {
    setTiers((prev) =>
      prev.map((tier) => (tier.id === id ? { ...tier, [field]: value } : tier))
    );
  };

  const handleAddTier = () => {
    setTiers((prev) => [
      ...prev,
      {
        id: `tier-${Date.now()}`,
        name: "",
        price: "",
        seats: "",
        sold: 0,
      },
    ]);
  };

  const handleRemoveTier = (id: string) => {
    setTiers((prev) => (prev.length > 1 ? prev.filter((t) => t.id !== id) : prev));
  };

  const handlePosterFile = async (file?: File) => {
    if (!file) return;
    setError(null);
    setPosterName(file.name);
    setUploadingPoster(true);

    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await uploadPosterToImgbb(formData);
      if (res.error || !res.url) {
        setError(res.error || "Failed to upload poster.");
      } else {
        setPosterUrl(res.url);
      }
    } catch {
      setError("Failed to upload poster to ImgBB.");
    } finally {
      setUploadingPoster(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hasSeatError || uploadingPoster) return;

    setError(null);
    setSavedNotice(null);
    setSubmitting(true);

    try {
      const formattedTiers = tiers.map((t) => ({
        id: t.id,
        name: t.name.trim(),
        price: Number(t.price) || 0,
        seats: Number(t.seats) || 0,
        sold: t.sold,
      }));

      if (isEdit && eventId) {
        const res = await updateEventAction(eventId, {
          name: eventName,
          category,
          date,
          starts,
          venue,
          city,
          description,
          posterUrl,
          tiers: formattedTiers,
        });
        if (res.error) {
          setError(res.error);
          return;
        }
        setSavedNotice("Changes saved successfully.");
        router.push("/organizer/events");
        router.refresh();
      } else {
        const res = await createEventAction({
          name: eventName,
          category,
          date,
          starts,
          venue,
          city,
          description,
          posterUrl,
          tiers: formattedTiers,
          organizerName: session?.user?.name || "Organizer",
          organizerEmail: session?.user?.email || "",
        });
        if (res.error) {
          setError(res.error);
          return;
        }
        setSavedNotice("Event created and sent to an admin for review.");
        router.push("/organizer/events");
        router.refresh();
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingEvent) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8">
        <p className="text-sm text-[#5F7373]">Loading event details...</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8"
    >
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
            {isEdit ? "Edit event" : "Create event"}
          </h1>
          <p className="mt-1 text-sm text-[#5F7373]">
            {isEdit
              ? `${eventName || "Update your event"}, awaiting or live on Ashor`
              : "Add your event details, poster, and ticket tiers."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/organizer/events")}
            className="h-10 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={hasSeatError || submitting || uploadingPoster}
            className="h-10 rounded-lg bg-[#A9DF32] px-4 text-sm font-semibold text-[#071414] hover:bg-[#98CE25] disabled:opacity-60"
          >
            {submitting
              ? "Saving..."
              : isEdit
                ? "Save changes"
                : "Create event"}
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {savedNotice && (
        <div className="mt-4 rounded-xl border border-[#D4E8A8] bg-[#EDF5D9] px-4 py-3 text-sm font-medium text-[#4E6D13]">
          {savedNotice}
        </div>
      )}

      {/* MAIN 2-COLUMN GRID */}
      <div className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_320px]">
        {/* LEFT COLUMN */}
        <div className="space-y-5">
          {/* DETAILS CARD */}
          <section className="rounded-xl border border-[#E5ECEC] bg-white p-6">
            <h2 className="text-base font-bold text-[#071414]">Details</h2>

            <div className="mt-5 space-y-4">
              {/* EVENT NAME */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="event-name"
                  className="text-xs font-semibold text-[#071414]"
                >
                  Event name
                </Label>
                <Input
                  id="event-name"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  placeholder="e.g. Winter Frequencies"
                  required
                  className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                />
              </div>

              {/* CATEGORY / DATE / STARTS */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="event-category"
                    className="text-xs font-semibold text-[#071414]"
                  >
                    Category
                  </Label>
                  <div className="relative">
                    <select
                      id="event-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm text-[#071414] outline-none focus:border-[#12494B]"
                    >
                      {CATEGORIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="event-date"
                    className="text-xs font-semibold text-[#071414]"
                  >
                    Date
                  </Label>
                  <Input
                    id="event-date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="15 Jan 2027"
                    required
                    className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="event-starts"
                    className="text-xs font-semibold text-[#071414]"
                  >
                    Starts
                  </Label>
                  <Input
                    id="event-starts"
                    value={starts}
                    onChange={(e) => setStarts(e.target.value)}
                    placeholder="6:00 PM"
                    required
                    className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                  />
                </div>
              </div>

              {/* VENUE / CITY */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="event-venue"
                    className="text-xs font-semibold text-[#071414]"
                  >
                    Venue
                  </Label>
                  <Input
                    id="event-venue"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Rabindra Sarobar, Dhanmondi"
                    required
                    className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="event-city"
                    className="text-xs font-semibold text-[#071414]"
                  >
                    City
                  </Label>
                  <div className="relative">
                    <select
                      id="event-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm text-[#071414] outline-none focus:border-[#12494B]"
                    >
                      {CITIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
                  </div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="event-description"
                  className="text-xs font-semibold text-[#071414]"
                >
                  Description
                </Label>
                <textarea
                  id="event-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell attendees what to expect at your event."
                  className="w-full rounded-lg border border-[#D5E0E0] bg-white px-3.5 py-2.5 text-sm text-[#071414] outline-none focus:border-[#12494B]"
                />
              </div>
            </div>
          </section>

          {/* TICKETS AND SEATS CARD */}
          <section className="rounded-xl border border-[#E5ECEC] bg-white p-6">
            <h2 className="text-base font-bold text-[#071414]">
              Tickets and seats
            </h2>

            <div className="mt-5 divide-y divide-[#E5ECEC]">
              {tiers.map((tier, index) => {
                const parsedSeats = Number(tier.seats);
                const invalidSeats =
                  tier.seats.trim() !== "" &&
                  (Number.isNaN(parsedSeats) || parsedSeats < tier.sold);
                const remaining = Math.max(0, (parsedSeats || 0) - tier.sold);

                return (
                  <div
                    key={tier.id}
                    className={cn(index > 0 ? "pt-5" : "", "pb-5 last:pb-0")}
                  >
                    <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-[1fr_140px_160px_40px]">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-[#071414]">
                          Ticket type
                        </Label>
                        <Input
                          value={tier.name}
                          onChange={(e) =>
                            handleTierChange(tier.id, "name", e.target.value)
                          }
                          placeholder="e.g. General standing"
                          required
                          className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-[#071414]">
                          Price (৳)
                        </Label>
                        <Input
                          type="number"
                          min={0}
                          value={tier.price}
                          onChange={(e) =>
                            handleTierChange(tier.id, "price", e.target.value)
                          }
                          placeholder="1200"
                          required
                          className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-[#071414]">
                          Seats
                        </Label>
                        <Input
                          type="number"
                          min={0}
                          value={tier.seats}
                          onChange={(e) =>
                            handleTierChange(tier.id, "seats", e.target.value)
                          }
                          placeholder="100"
                          required
                          aria-invalid={invalidSeats}
                          className={cn(
                            "h-10 rounded-lg bg-white px-3.5 text-sm text-[#071414]",
                            invalidSeats
                              ? "border-[#C24141] focus-visible:ring-[#C24141]"
                              : "border-[#D5E0E0] focus-visible:ring-[#12494B]"
                          )}
                        />

                        {invalidSeats ? (
                          <p className="flex items-start gap-1.5 pt-0.5 text-xs leading-snug font-medium text-[#A92F2F]">
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            <span>
                              {tier.sold} seats are already sold, so this
                              can&apos;t go below {tier.sold}.
                            </span>
                          </p>
                        ) : (
                          isEdit &&
                          tier.sold > 0 && (
                            <p className="pt-0.5 text-xs text-[#6B7F7F]">
                              {tier.sold} sold, {remaining} left
                            </p>
                          )
                        )}
                      </div>

                      <div className="sm:pt-6">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          disabled={tiers.length === 1 || tier.sold > 0}
                          onClick={() => handleRemoveTier(tier.id)}
                          aria-label="Remove ticket type"
                          className="h-10 w-10 rounded-lg border-[#D5E0E0] bg-white text-[#C24141] hover:bg-red-50 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 border-t border-[#E5ECEC] pt-5">
              <Button
                type="button"
                variant="outline"
                onClick={handleAddTier}
                className="h-10 gap-1.5 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
              >
                <Plus className="h-4 w-4" />
                Add ticket type
              </Button>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-5">
          {/* POSTER CARD */}
          <section className="rounded-xl border border-[#E5ECEC] bg-white p-5">
            <h2 className="text-base font-bold text-[#071414]">Poster</h2>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handlePosterFile(e.dataTransfer.files?.[0]);
              }}
              className="mt-4 flex h-56 flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[#A5C67A] bg-[#EEF5DC] p-4 text-center"
            >
              {uploadingPoster ? (
                <span className="text-sm font-semibold text-[#4E6D13]">
                  Uploading poster...
                </span>
              ) : posterUrl ? (
                <img
                  src={posterUrl}
                  alt={posterName || "Event poster preview"}
                  className="h-full w-full rounded-lg object-cover"
                />
              ) : (
                <span className="text-sm font-semibold text-[#4E6D13]">
                  Drop a poster here
                </span>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => handlePosterFile(e.target.files?.[0])}
            />

            <Button
              type="button"
              variant="outline"
              disabled={uploadingPoster}
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 h-10 w-full gap-2 rounded-lg border-[#D5E0E0] bg-white text-sm font-semibold text-[#071414] hover:bg-gray-50"
            >
              <ImageIcon className="h-4 w-4" />
              {uploadingPoster ? "Uploading..." : "Choose a file"}
            </Button>

            <p className="mt-2.5 text-xs leading-relaxed text-[#6B7F7F]">
              {posterName
                ? `Uploaded: ${posterName}`
                : "JPG or PNG, up to 5 MB. 1600 × 1800 looks best."}
            </p>
          </section>

          {/* AFTER YOU SAVE CARD */}
          <section className="rounded-xl border border-[#E5ECEC] bg-white p-5">
            <h2 className="text-sm font-bold text-[#071414]">
              After you save
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#5F7373]">
              New events and date changes go to an admin for review before they
              show on the site.
            </p>
          </section>
        </div>
      </div>
    </form>
  );
}
