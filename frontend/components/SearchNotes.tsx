import { useNotesStore } from "../src/stores/useNotesStore";
import sortNotes from "../src/utils/sortNotes";
import { useState, useMemo } from "react";
import NotesList from "./NotesList";
import SortDropdown from "./SortDropdown";

interface SearchNotesProps {
  onClose: () => void;
}

export default function SearchNotes({ onClose }: SearchNotesProps) {
  const notes = useNotesStore((state) => state.notes);
  // const onNoteDeleted = useNotesStore((state) => state.removeNote);
  // const deletingId = useNotesStore((state) => state.deletingId);
  // const onNoteEdit = useNotesStore((state) => state.editNote);
  // const deleteError = useNotesStore((state) => state.deleteError);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSortOrder, setSearchSortOrder] = useState<
    "newest" | "oldest" | "updated"
  >("newest");
  const searchedNotes = useMemo(() => {
    const filterNotes = notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    return sortNotes(filterNotes, searchSortOrder);
  }, [notes, searchQuery, searchSortOrder]);
  return (
    <>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by text or content..."
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
          }}
          required
        ></input>
        <button
          type="button"
          onClick={() => {
            setSearchQuery("");
            onClose();
          }}
        >
          Close
        </button>
      </div>
      {searchQuery.trim() !== "" && (
        <div className="notes-section">
          <SortDropdown
            sortOrder={searchSortOrder}
            onSortChange={setSearchSortOrder}
          />
          {searchedNotes.length > 0 ? (
            <NotesList
              notes={searchedNotes}
            />
          ) : (
            <p className="no-search-results">No Matching Results Found</p>
          )}
        </div>
      )}
    </>
  );
}
