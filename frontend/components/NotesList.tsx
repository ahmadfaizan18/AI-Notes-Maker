import { useNotesStore } from "../src/stores/useNotesStore";
import { useState } from "react";
import type { Note } from "../types/Note";
import "./NotesList.css";
import NoteCard from "./NoteCard";
import NoteDetailsCard from "./NoteDetailsCard";
interface NotesListProps {
  notes: Note[];
}

const NotesList = ({ notes }: NotesListProps) => {
  const onNoteDeleted = useNotesStore((state) => state.removeNote);
  const deletingId = useNotesStore((state) => state.deletingId);
  const onNoteEdit = useNotesStore((state) => state.editNote);
  const deleteError = useNotesStore((state) => state.deleteError);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [savingNoteId, setSavingNoteId] = useState<number | null>(null);
  const [editError, setEditError] = useState<string | null>(null);

  const handleEditClick = (note: Note) => {
    setEditingNoteId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };
  const handleSave = async (note: Note) => {
    setSavingNoteId(note.id);
    setEditError(null);

    try {
      await onNoteEdit(note.id, editTitle, editContent);
      setEditingNoteId(null);
    } catch (error) {
      setEditError(
        error instanceof Error ? error.message : "Failed To Update Note!",
      );
    } finally {
      setSavingNoteId(null);
    }
  };

  return notes.length === 0 ? (
    <p>You don't have any notes yet!</p>
  ) : (
    <div className="notes-list">
      {notes.map((note) => (
        <div
          key={note.id}
          className={editingNoteId === note.id ? "note" : "mb-5"}
        >
          {editingNoteId === note.id ? (
            <>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />
              <button
                onClick={() => handleSave(note)}
                disabled={savingNoteId === note.id}
              >
                {savingNoteId === note.id ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setEditingNoteId(null);
                  setEditError(null);
                }}
              >
                Cancel
              </button>
              {editError && <p className="edit-error">{editError}</p>}
            </>
          ) : (
            <NoteCard note={note} onSelect={setSelectedNote} />
          )}
          <div>
            {editingNoteId !== note.id && (
              <button onClick={() => handleEditClick(note)}>Edit</button>
            )}
            <button
              onClick={() => {
                if (
                  window.confirm("Are you sure you want to delete this note?")
                ) {
                  onNoteDeleted(note.id);
                }
              }}
              disabled={deletingId === note.id}
            >
              {deletingId === note.id ? "Deleting..." : "Delete"}
            </button>
            {deleteError && <p>{deleteError}</p>}
          </div>
        </div>
      ))}
      {selectedNote && (
        <NoteDetailsCard
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
        />
      )}
    </div>
  );
};

export default NotesList;
