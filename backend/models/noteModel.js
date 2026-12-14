const pool = require("../config/db");

const getAllNotes = async () => {
  const result = await pool.query(`SELECT
    n.id,n.title,n.content,n.created_at, n.updated_at,
    CASE
      WHEN c.id IS NOT NULL
      THEN json_build_object('id',c.id,'name',c.name) ELSE NULL END AS Category,
    COALESCE(json_agg(json_build_object('id', t.id, 'name', t.name))FILTER (WHERE t.id IS NOT NULL),
    '[]'::json) AS Tags
    FROM notes n
    LEFT JOIN categories c ON n.category_id = c.id
    LEFT JOIN note_tags nt ON n.id = nt.note_id
    LEFT JOIN tags t ON nt.tag_id = t.id
    GROUP BY n.id, n.title, c.id, n.created_at, n.updated_at
    ORDER BY n.id`);

  return result.rows;
};

const getNoteByID = async (id) => {
  const result = await pool.query(
    `SELECT
    n.id AS note_id,
    n.title,
    CASE
      WHEN c.id IS NOT NULL
      THEN json_build_object(
          'id', c.id,
          'name', c.name
      )
      ELSE NULL
      END AS category,
    COALESCE(
    json_agg(json_build_object('id', t.id, 'name', t.name)) FILTER (WHERE t.id IS NOT NULL),
    '[]'::json
    ) AS tags
    FROM notes n
    LEFT JOIN categories c ON n.category_id = c.id
    LEFT JOIN note_tags nt ON n.id = nt.note_id
    LEFT JOIN tags t ON nt.tag_id = t.id
    WHERE n.id=$1
    GROUP BY n.id, n.title, c.id
    ORDER BY n.id`,
    [id],
  );

  return result.rows;
};

const createNote = async (title, content, categoryID) => {
  const result = await pool.query(
    `INSERT INTO notes (title, content,category_id)
     VALUES ($1, $2,$3)
     RETURNING *`,
    [title, content, categoryID],
  );

  return result.rows[0];
};

const updateNote = async (id, title, content) => {
  const result = await pool.query(
    `UPDATE notes
     SET title = COALESCE($1, title),
         content = COALESCE($2, content),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $3
     RETURNING *`,
    [title, content, id],
  );

  return result.rows[0];
};

const deleteNote = async (id) => {
  const result = await pool.query(
    "DELETE FROM notes WHERE id = $1 RETURNING *",
    [id],
  );

  return result.rows[0];
};

const addTagsToNote = async (noteID, tagIDs) => {
  const result = await pool.query(
    `INSERT INTO note_tags (note_id, tag_id)
     SELECT $1, unnest($2::int[])
     ON CONFLICT (note_id, tag_id) DO NOTHING
     RETURNING note_id, tag_id`,
    [noteID, tagIDs],
  );

  return result.rows;
};

const removeTagFromNote = async (noteID, tagID) => {
  const result = await pool.query(
    `DELETE FROM note_tags
     WHERE note_id = $1 AND tag_id = $2
     RETURNING note_id, tag_id`,
    [noteID, tagID],
  );

  return result.rows[0];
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
