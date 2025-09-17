export default function EventCard({ event, isAdmin, onEdit, onDelete }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold">{event.title}</h3>
        <p className="text-gray-600">{event.date}</p>
      </div>
      {isAdmin && (
        <div className="space-x-2">
          <button onClick={() => onEdit(event)} className="px-3 py-1 bg-yellow-500 text-white rounded-lg">Edit</button>
          <button onClick={() => onDelete(event.id)} className="px-3 py-1 bg-red-600 text-white rounded-lg">Delete</button>
        </div>
      )}
    </div>
  );
}
