import { EventsList } from "@/components/EventsList";
import { Disclaimer } from "@/components/Disclaimer";
import { listEvents, eventCities, eventGenres } from "@/lib/events";

export default function EventsPage() {
  return (
    <main>
      <EventsList events={listEvents()} cities={eventCities()} genres={eventGenres()} />
      <Disclaimer />
    </main>
  );
}
