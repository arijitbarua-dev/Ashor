import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { getServerJwtToken } from "@/lib/actions/api";

const API_BASE_URL =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000";

export async function POST(req: NextRequest) {
  try {
    const headersList = await headers();
    const origin =
      headersList.get("origin") ||
      process.env.BETTER_AUTH_URL ||
      "http://localhost:3000";

    const body = await req.json();
    const { eventId, tierId, quantity, attendeeName, attendeeEmail } = body;

    if (!eventId) {
      return NextResponse.json(
        { error: "Event ID is required." },
        { status: 400 }
      );
    }

    // Check if user already booked this event
    const jwt = await getServerJwtToken();
    if (attendeeEmail && jwt) {
      const checkRes = await fetch(
        `${API_BASE_URL}/bookings/check-existing?eventId=${encodeURIComponent(
          eventId
        )}&attendeeEmail=${encodeURIComponent(attendeeEmail)}`,
        {
          headers: { Authorization: `Bearer ${jwt}` },
          cache: "no-store",
        }
      );
      if (checkRes.ok) {
        const checkData = await checkRes.json();
        if (checkData.booked) {
          return NextResponse.json(
            { error: "You have already purchased a ticket for this event." },
            { status: 409 }
          );
        }
      }
    }

    // Fetch live event details from backend
    const eventRes = await fetch(
      `${API_BASE_URL}/events/${encodeURIComponent(eventId)}?publicOnly=true`,
      { cache: "no-store" }
    );
    if (!eventRes.ok) {
      return NextResponse.json(
        { error: "Approved event not found." },
        { status: 404 }
      );
    }
    const event = await eventRes.json();
    const tiers = Array.isArray(event.tiers) ? event.tiers : [];
    const selectedTier =
      tiers.find((t: { id: string }) => t.id === tierId) || tiers[0];

    if (!selectedTier) {
      return NextResponse.json(
        { error: "Ticket tier not found." },
        { status: 400 }
      );
    }

    const qty = Math.min(6, Math.max(1, Number(quantity) || 1));
    const remaining =
      (Number(selectedTier.seats) || 0) - (Number(selectedTier.sold) || 0);
    if (qty > remaining) {
      return NextResponse.json(
        { error: `Only ${remaining} seats left in ${selectedTier.name}.` },
        { status: 400 }
      );
    }

    const unitPrice = Number(selectedTier.price) || 0;
    const subtotal = unitPrice * qty;
    const serviceFee = Math.round(subtotal * 0.02);

    const lineItems: {
      price_data: {
        currency: string;
        product_data: { name: string; description?: string };
        unit_amount: number;
      };
      quantity: number;
    }[] = [
      {
        price_data: {
          currency: "bdt",
          product_data: {
            name: `${event.name} — ${selectedTier.name}`,
            description: `${event.date}, ${event.starts} • ${event.venue}, ${event.city}`,
          },
          unit_amount: Math.round(unitPrice * 100),
        },
        quantity: qty,
      },
    ];

    if (serviceFee > 0) {
      lineItems.push({
        price_data: {
          currency: "bdt",
          product_data: {
            name: "Ashor Service Fee",
          },
          unit_amount: Math.round(serviceFee * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      customer_email: attendeeEmail || undefined,
      metadata: {
        eventId: String(event._id),
        tierId: String(selectedTier.id),
        quantity: String(qty),
        attendeeName: String(attendeeName || "Attendee"),
        attendeeEmail: String(attendeeEmail || ""),
      },
      success_url: `${origin}/payments/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payments/cancel?event_id=${encodeURIComponent(
        event._id
      )}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create Stripe session";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get("session_id");
    if (!sessionId) {
      return NextResponse.json(
        { error: "session_id is required" },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") {
      return NextResponse.json(
        { error: "Payment has not been completed yet." },
        { status: 400 }
      );
    }

    const meta = session.metadata || {};
    const jwt = await getServerJwtToken();
    const confirmRes = await fetch(`${API_BASE_URL}/bookings/stripe-confirm`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(jwt ? { Authorization: `Bearer ${jwt}` } : {}),
      },
      body: JSON.stringify({
        stripeSessionId: session.id,
        stripePaymentIntentId:
          typeof session.payment_intent === "string"
            ? session.payment_intent
            : session.payment_intent?.id,
        eventId: meta.eventId,
        tierId: meta.tierId,
        quantity: Number(meta.quantity) || 1,
        attendeeName:
          meta.attendeeName || session.customer_details?.name || "Attendee",
        attendeeEmail:
          meta.attendeeEmail || session.customer_details?.email || "",
      }),
      cache: "no-store",
    });

    const booking = await confirmRes.json();
    if (!confirmRes.ok) {
      return NextResponse.json(
        { error: booking?.message || "Failed to confirm booking." },
        { status: confirmRes.status }
      );
    }

    return NextResponse.json({ booking });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to verify Stripe session";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
