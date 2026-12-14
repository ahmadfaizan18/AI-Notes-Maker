import { useState } from "react";
// import type { Note } from "../types/Note";
import { useNotesStore } from "../src/stores/useNotesStore";
import "./CreateNote.css";

interface CreateNoteProps {
  onSaved: () => void;
  onCancel: () => void;
}

const CreateNote = ({ onSaved, onCancel }: CreateNoteProps) => {
  const createNote = useNotesStore((state) => state.createNote);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await createNote(title, content);
      onSaved();
      setTitle("");
      setContent("");
      //setLoading(false);
      setError(null);
    } catch (error) {
      console.log(error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed To Create A Note!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="create-note-form" onSubmit={handleSubmit}>
      <div>
        <input
          className="note-title-input"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Note title"
          required
        />

        <textarea
          className="note-content-input"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your note..."
          required
        />

        <div className="note-form-buttons">
          <button className="save-note-btn" type="submit" disabled={loading}>
            {loading ? "Posting..." : "Save Your Note"}
          </button>
          <button className="cancel-note-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
        {error && <p>{error}</p>}
      </div>
    </form>
  );
};

export default CreateNote;
