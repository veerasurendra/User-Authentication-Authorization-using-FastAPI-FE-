import { StatusBadge, PriorityBadge } from "./Badge";

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="card p-4 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 break-words">{task.title}</h3>
        <div className="flex gap-1 shrink-0">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 break-words">{task.description}</p>
      )}

      <p className="text-xs text-gray-400">
        Updated {new Date(task.updated_at).toLocaleString()}
      </p>

      <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 mt-2">
        <button className="btn-secondary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn-danger" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </div>
  );
}
