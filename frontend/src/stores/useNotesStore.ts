import { create } from "zustand";
import type { Note, NoteCategory, NoteTag } from "../../types/Note";
import {
  getNotes,
  postNote,
  addTagsToNote,
  patchNote,
  deleteNote,
} from "../services/noteService";

interface CreateNoteResult {
  note: Note;
  warning?: string;
}

interface NotesStoreState {
  notes: Note[];
  loading: boolean;
  error: string | null;
  deletingId: number | null;
  deleteError: string | null;
  fetchNotes: () => Promise<void>;
  createNote: (
    title: string,
    content: string,
    category: NoteCategory | null,
    tags: NoteTag[],
  ) => Promise<CreateNoteResult>;
  editNote: (id: number, title: string, content: string) => Promise<Note>;
  removeNote: (id: number) => Promise<void>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useNotesStore = create<NotesStoreState>((set) => ({
  notes: [],
  loading: false,
  error: null,
  deletingId: null,
  deleteError: null,

  fetchNotes: async () => {
    set({ loading: true, error: null });
    try {
      const notes = await getNotes();
      set({ notes });
    } catch (error) {
      console.error(error);
      set({ error: "Failed To Fetch Notes!" });
    } finally {
      set({ loading: false });
    }
  },

  createNote: async (title, content, category, tags) => {
    const createdNote = await postNote(title, content, category?.id ?? null);
    let warning: string | undefined;
    let fallbackNote: Note = { ...createdNote, category, tags: [] };

    set((state) => ({
      notes: [...state.notes.filter((note) => note.id !== createdNote.id), fallbackNote],
    }));

    if (tags.length > 0) {
      try {
        await addTagsToNote(createdNote.id, tags.map((tag) => tag.id));
        fallbackNote = { ...fallbackNote, tags };
      } catch (error) {
        console.error(error);
        warning = "The note was created, but its selected tags could not be added.";
      }
    }

    try {
      const notes = await getNotes();
      set({ notes });
      return {
        note: notes.find((note) => note.id === createdNote.id) ?? fallbackNote,
        warning,
      };
    } catch (error) {
      console.error(error);
      return { note: fallbackNote, warning };
    }
  },

  editNote: async (id, title, content) => {
    const updatedNote = await patchNote(id, title, content);

    set((state) => ({
      notes: state.notes.map((note) => (note.id === id ? updatedNote : note)),
    }));

    return updatedNote;
  },

  removeNote: async (id) => {
    set({ deletingId: id, deleteError: null });

    try {
      await deleteNote(id);
      set((state) => ({
        notes: state.notes.filter((note) => note.id !== id),
      }));
    } catch (error) {
      console.error(error);
      set({ deleteError: "Failed To Delete Note!" });
      throw error;
    } finally {
      set({ deletingId: null });
    }
  },
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
