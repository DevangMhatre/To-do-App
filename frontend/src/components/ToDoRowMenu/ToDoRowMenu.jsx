import { useState } from "react";
import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import "./ToDoRowMenu.css";

function ToDoRowMenu({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false);

  function handleEdit() {
    setOpen(false);
    onEdit();
  }

  function handleDelete() {
    setOpen(false);
    onDelete();
  }

  return (
    <div
      className="row-menu"
      onClick={(e) => e.stopPropagation()}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="row-menu-button"
        aria-label="More actions"
        onClick={() => setOpen(!open)}
      >
        <Ellipsis size={18} />
      </button>

      {open && (
        <div className="row-menu-list">
          <button className="row-menu-item" onClick={handleEdit}>
            <Pencil size={16} /> Edit
          </button>
          <button className="row-menu-item delete" onClick={handleDelete}>
            <Trash2 size={16} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default ToDoRowMenu;
