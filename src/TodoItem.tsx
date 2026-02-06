import { Trash } from "lucide-react";
// import { todo } from "node:test";

type Priority = "Urgente" | "Moyenne" | "Basse";

type todo = {
  id: number;
  text: string;
  priority: Priority;
};

type Props = {
  Todo: todo;
  onDelete: () => void;
  isSelected: boolean;
  onToggleSelect: (id: number) => void
};
const TodoItem = ({ Todo, onDelete, isSelected, onToggleSelect}: Props) => {
  return (
    <div className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary checkbox-sm"
            checked={isSelected}
            onChange={() => onToggleSelect(Todo.id)}
          />
          <span className="text-md font-bold">
            <span>{Todo.text}</span>
          </span>
          <span
            className={`badge badge-sm badge-soft
                    ${Todo.priority === "Urgente" ? "badge-error" : Todo.priority === "Moyenne" ? "badge-warning" : "badge-success"}`}
          >
            {Todo.priority}
          </span>
        </div>

        <div>
          <button className="btn btn-sm btn-error btn-soft" onClick={onDelete}>
            <Trash className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
