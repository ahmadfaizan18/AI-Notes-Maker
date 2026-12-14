export interface NoteCategory {
  id: number;
  name: string;
}

export interface NoteTag {
  id: number;
  name: string;
}

export interface Note {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  category?: NoteCategory | null;
  tags?: NoteTag[];
}