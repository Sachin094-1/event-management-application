import { useEffect, useState } from "react";
import { fetchEvents, createEvent, updateEvent, deleteEvent } from "../api";
import EventCard from "../Components/EventCard";
import EventForm from "../Components/EventForm";

export default function EventManagement() {
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => fetchEvents().then((res) => setEvents(res.data));

  const handleSubmit = async (data) => {
    if (editing) {
      await updateEvent(editing.id, data);
    } else {
      await createEvent(data);
    }
    setEditing(null);
    loadEvents();
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Manage Events</h2>
      <EventForm onSubmit={handleSubmit} initialData={editing} />
      <div className="space-y-3">
        {events.map((ev) => (
          <EventCard
            key={ev.id}
            event={ev}
            isAdmin
            onEdit={setEditing}
            onDelete={async (id) => {
              await deleteEvent(id);
              loadEvents();
            }}
          />
        ))}
      </div>
    </div>
  );
}
