import { useEffect, useState } from "react";
import EventCard from "../Components/EventCard";

export default function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Dummy events instead of fetching from API
    const dummy = [
      { id: 1, title: "Tech Conference 2025", date: "2025-10-12" },
      { id: 2, title: "Music Festival", date: "2025-11-05" },
      { id: 3, title: "Startup Pitch Night", date: "2025-09-30" },
    ];
    setEvents(dummy);
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold">All Events</h2>
      {events.map((ev) => (
        <EventCard key={ev.id} event={ev} isAdmin={false} />
      ))}
    </div>
  );
}
