import { notFound } from "next/navigation";
import { EventDetail } from "@/components/EventDetail";
import { CrewUp } from "@/components/CrewUp";
import { Disclaimer } from "@/components/Disclaimer";
import { getEvent, getCrews } from "@/lib/events";

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = getEvent(id);
  if (!event) notFound();

  const crews = getCrews(event.id);

  return (
    <main className="pb-10">
      <EventDetail event={event} />
      <CrewUp eventId={event.id} initialCrews={crews} />
      <Disclaimer />
    </main>
  );
}
