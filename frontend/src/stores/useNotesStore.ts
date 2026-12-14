import { create } from "zustand";
import type { Note } from "../../types/Note";
import {
  getNotes,
  postNote,
  patchNote,
  deleteNote,
} from "../services/noteService";

interface NotesStoreState {
  notes: Note[];
  loading: boolean;
  error: string | null;
  deletingId: number | null;
  deleteError: string | null;
  fetchNotes: () => Promise<void>;
  createNote: (title: string, content: string) => Promise<Note>;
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

  createNote: async (title, content) => {
    const note = await postNote(title, content);

    set((state) => ({
      notes: [...state.notes, note],
    }));

    return note;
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
