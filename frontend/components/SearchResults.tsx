import { useMemo, useState } from "react";
import { useNotesStore } from "../src/stores/useNotesStore";
import sortNotes from "../src/utils/sortNotes";
import NotesList from "./NotesList";
import SortDropdown from "./SortDropdown";

export default function SearchResults() {
  const notes = useNotesStore((state) => state.notes);
  const searchQuery = useNotesStore((state) => state.searchQuery);
  const [sortOrder, setSortOrder] = useState<
    "newest" | "oldest" | "updated"
  >("newest");

  const searchedNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matchingNotes = notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query),
    );

    return sortNotes(matchingNotes, sortOrder);
  }, [notes, searchQuery, sortOrder]);

  if (!searchQuery.trim()) return null;

  return (
    <div className="notes-section">
      <SortDropdown sortOrder={sortOrder} onSortChange={setSortOrder} />
      {searchedNotes.length > 0 ? (
        <NotesList notes={searchedNotes} />
      ) : (
        <p className="no-search-results">No Matching Results Found</p>
      )}
    </div>
  );
}