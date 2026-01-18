import db from '../../config/db.js';

const getNews = (req, res) => {
  const sql = `
    SELECT a.*, c.name as category_name, u.full_name as author_name
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.category_id
    LEFT JOIN users u ON a.author_id = u.user_id
    WHERE a.status = 'published'
    ORDER BY a.published_at DESC
    LIMIT 20
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

const getArticle = (req, res) => {
  const sql = `
    SELECT a.*, c.name as category_name, u.full_name as author_name
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.category_id
    LEFT JOIN users u ON a.author_id = u.user_id
    WHERE a.slug = ?
  `;
  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (row) {
      res.json(row);
    } else {
      res.status(404).json({ error: 'Article not found' });
    }
  });
};

export { getNews, getArticle };