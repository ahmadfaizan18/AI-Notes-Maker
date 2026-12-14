import { type KeyboardEvent } from "react";
import type { Note } from "../types/Note";

interface NoteCardProps {
  note: Note;
  onSelect: (note: Note) => void;
}

export default function NoteCard({ note, onSelect }: NoteCardProps) {
  const words = note.content.trim().split(/\s+/);
  const preview =
    words.length > 20
      ? `${words.slice(0, 20).join(" ")}…`
      : note.content;

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(note);
    }
  };

  return (
    <article
      className="w-full cursor-pointer rounded-lg border border-[#ddd] p-5 text-left hover:shadow-sm"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(note)}
      onKeyDown={handleKeyDown}
    >
      <h2>{note.title}</h2>
      <p>{preview}</p>

      {note.category && <small>{note.category.name}</small>}

      <div className="mt-2 flex flex-wrap gap-2">
        {(note.tags ?? []).map((tag) => (
          <span key={tag.id}>#{tag.name}</span>
        ))}
      </div>
    </article>
  );
}