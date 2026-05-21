const pool = require('../config/db');

exports.getAllMenuItems = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM menu_items ORDER BY category, name');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, image, availability } = req.body;
    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'name, price, category are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO menu_items (name, description, price, category, image, availability) VALUES (?,?,?,?,?,?)',
      [name, description || '', price, category, image || '🍵', availability ?? 1]
    );
    const [rows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, image, availability } = req.body;
    await pool.query(
      'UPDATE menu_items SET name=?, description=?, price=?, category=?, image=?, availability=? WHERE id=?',
      [name, description, price, category, image, availability ?? 1, id]
    );
    const [rows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM menu_items WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, message: 'Menu item deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
