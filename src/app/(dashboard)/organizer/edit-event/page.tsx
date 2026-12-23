import { EventForm } from "@/app/components/organizer/event-form";

export default async function EditEventPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return <EventForm mode="edit" eventId={id} />;
}
