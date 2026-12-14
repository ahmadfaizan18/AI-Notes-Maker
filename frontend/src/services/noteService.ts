import type { Note, NoteCategory, NoteTag } from "../../types/Note";

const API_URL = "http://localhost:3000/api/v1";

async function readResponse<T>(response: Response, fallbackMessage: string): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || fallbackMessage);
  }
  return data as T;
}

export async function getNotes() {
  try {
    const response = await fetch(`${API_URL}/notes`, {
      method: "GET",
    });
    const data = await readResponse<{
      data: {
        notes: Array<Note & { Category?: NoteCategory | null; Tags?: NoteTag[] }>;
      };
    }>(response, "Failed to fetch notes");

    return data.data.notes.map(({ Category, Tags, ...note }) => ({
      ...note,
      category: note.category ?? Category ?? null,
      tags: note.tags ?? Tags ?? [],
    }));
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getCategories(): Promise<NoteCategory[]> {
  const response = await fetch(`${API_URL}/categories`);
  const data = await readResponse<{ data: { categories: NoteCategory[] } }>(
    response,
    "Failed to fetch categories",
  );
  return data.data.categories;
}

export async function createCategory(name: string): Promise<NoteCategory> {
  const response = await fetch(`${API_URL}/categories`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  const data = await readResponse<{ data: { category: NoteCategory } }>(
    response,
    "Failed to create category",
  );
  return data.data.category;
}

export async function getTags(): Promise<NoteTag[]> {
  const response = await fetch(`${API_URL}/tags`);
  const data = await readResponse<{ data: { tags: NoteTag[] } }>(
    response,
    "Failed to fetch tags",
  );
  return data.data.tags;
}

export async function createTag(name: string): Promise<NoteTag> {
  const response = await fetch(`${API_URL}/tags`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  const data = await readResponse<{ data: { tag: NoteTag } }>(
    response,
    "Failed to create tag",
  );
  return data.data.tag;
}

export async function postNote(
  title: string,
  content: string,
  categoryID: number | null = null,
) {
  try {
    const response = await fetch(`${API_URL}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
        categoryID,
      }),
    });

    const data = await readResponse<{ data: { note: Note } }>(
      response,
      "Failed to create note",
    );
    return data.data.note;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function addTagsToNote(noteId: number, tagIds: number[]) {
  const response = await fetch(`${API_URL}/notes/${noteId}/tags`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tagIds }),
  });
  await readResponse(response, "Failed to add tags to note");
}

export async function deleteNote(id: number) {
  try {
    const response = await fetch(`${API_URL}/notes/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      return;
    } else throw new Error("Failed To Fetch");
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function patchNote(id: number, title: string, content: string) {
  try {
    const response = await fetch(`${API_URL}/notes/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
      }),
    });
    if (response.ok) {
      const data = await response.json();
      return data.data.note;
    } else {
      const data =await response.json()
      throw new Error(data.message || "Failed To Update Note");
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
}
