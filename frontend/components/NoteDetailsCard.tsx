import { useEffect } from "react";
import type { Note } from "../types/Note";

interface NoteDetailsCardProps {
  note: Note;
  onClose: () => void;
}

export default function NoteDetailsCard({
  note,
  onClose,
}: NoteDetailsCardProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <section
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#ddd] bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="mb-4 flex items-center justify-between gap-4">
          <h2 id="note-details-title">{note.title}</h2>
          <button type="button" aria-label="Close note details" onClick={onClose}>
            ×
          </button>
        </header>

        <p className="whitespace-pre-wrap break-words">{note.content}</p>

        {note.category && <p>Category: {note.category.name}</p>}
        {note.tags && <p>Tags: {note.tags.map((tag) => `#${tag.name}`).join(" ")}</p>}

        <p>Created: {new Date(note.created_at).toLocaleString()}</p>
        <p>Updated: {new Date(note.updated_at).toLocaleString()}</p>
      </section>
    </div>
  );
}