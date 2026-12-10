const Note = require("../models/noteModel");
const Tag = require("../models/tagModel");

const isValidId = (id) => {
  return Number.isInteger(Number(id)) && Number(id) > 0;
};

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.getAllNotes();

    res.status(200).json({
      status: "success",
      data: {
        number: notes.length,
        notes,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch notes",
    });
  }
};

const getNoteByID = async (req, res) => {
  try {
    if (!isValidId(req.params.id))
      return res.status(400).json({
        status: "error",
        message: "Invalid ID!",
      });
    const note = await Note.getNoteByID(req.params.id);

    if (note.length === 0) {
      return res.status(404).json({
        status: "error",
        message: `No Note with id:${req.params.id} exists`,
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        note,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch note",
    });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content, categoryID } = req.body;

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        status: "error",
        message: "Title and content are required",
      });
    }
    if (
      categoryID !== undefined &&
      categoryID !== null &&
      !isValidId(categoryID)
    ) {
      return res.status(400).json({
        status: "error",
        message: "Invalid category ID!",
      });
    }

    const categoryId = categoryID ?? null;

    const note = await Note.createNote(
      title.trim(),
      content.trim(),
      categoryId,
    );

    res.status(201).json({
      status: "success",
      data: {
        note,
      },
    });
  } catch (err) {
    console.log(err);
    if (err.code === "23503") {
      return res.status(409).json({
        status: "error",
        message: "Category doesn't exist",
      });
    }
    res.status(500).json({
      status: "error",
      message: "Failed to create note",
    });
  }
};

const updateNote = async (req, res) => {
  try {
    if (!isValidId(req.params.id))
      return res.status(400).json({
        status: "error",
        message: "Invalid ID!",
      });

    const id = Number(req.params.id);
    const { title, content } = req.body;

    if (
      (title !== undefined && (typeof title !== "string" || !title.trim())) ||
      (content !== undefined &&
        (typeof content !== "string" || !content.trim()))
    ) {
      return res.status(400).json({
        status: "error",
        message: "Title and content must be non-empty strings",
      });
    }

    const note = await Note.updateNote(id, title, content);

    if (!note) {
      return res.status(404).json({
        status: "error",
        message: `No Note with id:${id} exists`,
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        note,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      status: "error",
      message: "Failed to update note",
    });
  }
};

const deleteNote = async (req, res) => {
  try {
    if (!isValidId(req.params.id))
      return res.status(400).json({
        status: "error",
        message: "Invalid ID!",
      });
    const id = Number(req.params.id);
    const note = await Note.deleteNote(id);

    if (!note) {
      return res.status(404).json({
        status: "error",
        message: `No Note with id:${id} exists`,
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        note,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      status: "error",
      message: "Failed to delete note",
    });
  }
};

const addTagsToNote = async (req, res) => {
  try {
    // Validate note ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid note ID!",
      });
    }

    const noteID = Number(req.params.id);
    const { tagIds } = req.body;

    // Validate tagIds
    if (
      !Array.isArray(tagIds) ||
      tagIds.length === 0 ||
      !tagIds.every(isValidId)
    ) {
      return res.status(400).json({
        status: "error",
        message: "tagIds must be a non-empty array of valid IDs",
      });
    }

    // Check whether note exists
    const existingNote = await Note.getNoteByID(noteID);

    if (existingNote.length === 0) {
      return res.status(404).json({
        status: "error",
        message: `No Note with id:${noteID} exists`,
      });
    }

    const addedTags = await Note.addTagsToNote(noteID, tagIds);

    res.status(200).json({
      status: "success",
      message: "Tags associated with note successfully",
      data: {
        addedTags,
      },
    });
  } catch (err) {
    console.log(err);

    if (err.code === "23503") {
      return res.status(404).json({
        status: "error",
        message: "One or more tag IDs do not exist",
      });
    }

    res.status(500).json({
      status: "error",
      message: "Failed to associate tags with note",
    });
  }
};

const removeTagFromNote = async (req, res) => {
  try {
    if (!isValidId(req.params.id) || !isValidId(req.params.tagId)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid note ID or tag ID!",
      });
    }

    const noteID = Number(req.params.id);
    const tagID = Number(req.params.tagId);

    const existingNote = await Note.getNoteByID(noteID);

    if (existingNote.length === 0) {
      return res.status(404).json({
        status: "error",
        message: `No Note with id:${noteID} exists`,
      });
    }

    const existingTag = await Tag.getTagByID(tagID);

    if (!existingTag) {
      return res.status(404).json({
        status: "error",
        message: `No Tag with id:${tagID} exists`,
      });
    }

    const removedTag = await Note.removeTagFromNote(noteID, tagID);

    if (!removedTag) {
      return res.status(404).json({
        status: "error",
        message: "This tag is not associated with the note",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Tag removed from note successfully",
      data: {
        removedTag,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      status: "error",
      message: "Failed to remove tag from note",
    });
  }
};

module.exports = {
  getAllNotes,
  getNoteByID,
  createNote,
  updateNote,
  deleteNote,
  addTagsToNote,
  removeTagFromNote
};
