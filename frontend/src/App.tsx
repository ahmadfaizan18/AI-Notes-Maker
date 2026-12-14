import { useState, useMemo, useRef, useEffect } from "react";
import CreateNote from "../components/CreateNote.tsx";
import NotesList from "../components/NotesList";
import SortDropdown from "../components/SortDropdown.tsx";
import sortNotes from "./utils/sortNotes";
import "./App.css";
import { useNotesStore } from "./stores/useNotesStore";
import Navbar from "../components/Navbar.tsx";
import SearchResults from "../components/SearchResults";

export default function App() {
  const notes = useNotesStore((state) => state.notes);
  const loading = useNotesStore((state) => state.loading);
  const error = useNotesStore((state) => state.error);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);
  const searchQuery = useNotesStore((state) => state.searchQuery);

  useEffect(() => {
    void fetchNotes();
  }, [fetchNotes]);
  const [showNotes, setShowNotes] = useState(false);
  const [showCreateNote, setShowCreateNote] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "updated">(
    "newest",
  );
  const [savedMessage, setSavedMessage] = useState("");
  const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sortedNotes = useMemo(() => {
    const notesCopy = [...notes];

    return sortNotes(notesCopy, sortOrder);
  }, [notes, sortOrder]);

  const handleNoteSaved = () => {
    setShowCreateNote(false);
    setSavedMessage("Note Created Succesfully!");

    if (successTimer.current !== null) clearTimeout(successTimer.current);
    successTimer.current = setTimeout(() => {
      setSavedMessage("");
    }, 10000);
  };

  const viewNotes = () => {
    setShowNotes((prev) => !prev);
  };

  const showCreateNoteFunc = () => {
    setShowCreateNote((prev) => !prev);
  };

  return (
    <>
      <Navbar/>

      {loading && <p>Loading notes...</p>}
      {error && <p className="fetch-error">{error}</p>}
      {searchQuery.trim() !== "" && !loading && !error && <SearchResults />}

      <div className="main-buttons">
        {showCreateNote ? (
          <CreateNote onSaved={handleNoteSaved} onCancel={showCreateNoteFunc} />
        ) : (
          <button className="create-note-btn" onClick={showCreateNoteFunc}>
            Create A Note!
          </button>
        )}
        {savedMessage && <p className="success-message">{savedMessage}</p>}
        {showNotes && (
          <div className="notes-section">
            <SortDropdown sortOrder={sortOrder} onSortChange={setSortOrder} />
            <NotesList notes={sortedNotes} />
          </div>
        )}

        <button className="view-notes-btn" onClick={viewNotes}>
          {showNotes ? "Close" : "View Your Notes"}
        </button>
      </div>
    </>
  );
}
