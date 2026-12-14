import { useEffect, useState, type FormEvent } from "react";
import type { NoteCategory, NoteTag } from "../types/Note";
import { useNotesStore } from "../src/stores/useNotesStore";
import {
  createCategory,
  createTag,
  getCategories,
  getTags,
} from "../src/services/noteService";
import "./CreateNote.css";

interface CreateNoteProps {
  onSaved: (warning?: string) => void;
  onCancel: () => void;
}

const CreateNote = ({ onSaved, onCancel }: CreateNoteProps) => {
  const createNote = useNotesStore((state) => state.createNote);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState<NoteCategory[]>([]);
  const [tags, setTags] = useState<NoteTag[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newTagName, setNewTagName] = useState("");
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [saving, setSaving] = useState(false);
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [creatingTag, setCreatingTag] = useState(false);
  const [optionsError, setOptionsError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadOptions = async () => {
      const [categoryResult, tagResult] = await Promise.allSettled([
        getCategories(),
        getTags(),
      ]);

      if (!active) return;

      if (categoryResult.status === "fulfilled") {
        setCategories(categoryResult.value);
      } else {
        setOptionsError("Could not load categories. You can still create a note.");
      }

      if (tagResult.status === "fulfilled") {
        setTags(tagResult.value);
      } else {
        setOptionsError((current) =>
          current
            ? `${current} Could not load tags.`
            : "Could not load tags. You can still create a note.",
        );
      }

      setLoadingOptions(false);
    };

    void loadOptions();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const category =
        categories.find((item) => String(item.id) === selectedCategoryId) ?? null;
      const selectedTags = tags.filter((tag) => selectedTagIds.includes(tag.id));
      const result = await createNote(
        title.trim(),
        content.trim(),
        category,
        selectedTags,
      );
      onSaved(result.warning);
      setTitle("");
      setContent("");
      setError(null);
    } catch (submitError) {
      console.error(submitError);
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Failed to create note.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreateCategory = async () => {
    const name = newCategoryName.trim();
    if (!name) return;

    setCreatingCategory(true);
    setError(null);
    try {
      const category = await createCategory(name);
      setCategories((current) =>
        [...current.filter((item) => item.id !== category.id), category].sort(
          (first, second) => first.name.localeCompare(second.name),
        ),
      );
      setSelectedCategoryId(String(category.id));
      setNewCategoryName("");
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "Failed to create category.",
      );
    } finally {
      setCreatingCategory(false);
    }
  };

  const handleCreateTag = async () => {
    const name = newTagName.trim();
    if (!name) return;

    setCreatingTag(true);
    setError(null);
    try {
      const tag = await createTag(name);
      setTags((current) =>
        [...current.filter((item) => item.id !== tag.id), tag].sort(
          (first, second) => first.name.localeCompare(second.name),
        ),
      );
      setSelectedTagIds((current) =>
        current.includes(tag.id) ? current : [...current, tag.id],
      );
      setNewTagName("");
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "Failed to create tag.",
      );
    } finally {
      setCreatingTag(false);
    }
  };

  return (
    <form className="create-note-form" onSubmit={handleSubmit}>
      <div className="create-note-fields">
        <input
          className="note-title-input"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Note title"
          aria-label="Note title"
          required
        />

        <textarea
          className="note-content-input"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your note..."
          aria-label="Note content"
          required
        />

        <section className="note-metadata-section" aria-labelledby="category-heading">
          <h2 id="category-heading">Category</h2>
          <label className="visually-hidden" htmlFor="note-category">
            Select a category
          </label>
          <select
            id="note-category"
            className="note-option-select"
            value={selectedCategoryId}
            onChange={(event) => setSelectedCategoryId(event.target.value)}
            disabled={loadingOptions || saving}
          >
            <option value="">No category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <div className="create-option-row">
            <input
              type="text"
              value={newCategoryName}
              onChange={(event) => setNewCategoryName(event.target.value)}
              placeholder="New category name"
              aria-label="New category name"
              disabled={loadingOptions || saving || creatingCategory}
            />
            <button
              type="button"
              onClick={handleCreateCategory}
              disabled={
                loadingOptions || saving || creatingCategory || !newCategoryName.trim()
              }
            >
              {creatingCategory ? "Adding..." : "Add category"}
            </button>
          </div>
        </section>

        <section className="note-metadata-section" aria-labelledby="tags-heading">
          <h2 id="tags-heading">Tags</h2>
          {loadingOptions ? (
            <p className="note-options-hint">Loading categories and tags...</p>
          ) : tags.length === 0 ? (
            <p className="note-options-hint">No tags yet. Add one below.</p>
          ) : (
            <div className="note-tag-options">
              {tags.map((tag) => (
                <label className="note-tag-option" key={tag.id}>
                  <input
                    type="checkbox"
                    checked={selectedTagIds.includes(tag.id)}
                    onChange={() =>
                      setSelectedTagIds((current) =>
                        current.includes(tag.id)
                          ? current.filter((id) => id !== tag.id)
                          : [...current, tag.id],
                      )
                    }
                    disabled={saving}
                  />
                  <span>{tag.name}</span>
                </label>
              ))}
            </div>
          )}

          <div className="create-option-row">
            <input
              type="text"
              value={newTagName}
              onChange={(event) => setNewTagName(event.target.value)}
              placeholder="New tag name"
              aria-label="New tag name"
              disabled={loadingOptions || saving || creatingTag}
            />
            <button
              type="button"
              onClick={handleCreateTag}
              disabled={loadingOptions || saving || creatingTag || !newTagName.trim()}
            >
              {creatingTag ? "Adding..." : "Add tag"}
            </button>
          </div>
        </section>

        {optionsError && <p className="note-options-hint">{optionsError}</p>}

        <div className="note-form-buttons">
          <button className="save-note-btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save your note"}
          </button>
          <button
            className="cancel-note-btn"
            type="button"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        </div>
        {error && (
          <p className="note-form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
};

export default CreateNote;