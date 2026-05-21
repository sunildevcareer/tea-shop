const pool = require('../config/db');

exports.getAllOrders = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { item_name, item_id, quantity, total_price, table_number } = req.body;
    if (!item_name || !total_price || !table_number) {
      return res.status(400).json({ success: false, message: 'item_name, total_price, table_number are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO orders (item_name, item_id, quantity, total_price, table_number, status) VALUES (?,?,?,?,?,?)',
      [item_name, item_id || null, quantity || 1, total_price, table_number, 'pending']
    );
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [result.insertId]);
    const newOrder = rows[0];

    // Emit real-time event via socket.io (attached to req.app)
    const io = req.app.get('io');
    if (io) io.emit('new_order', newOrder);

    res.status(201).json({ success: true, data: newOrder });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ['pending', 'preparing', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const [result] = await pool.query('UPDATE orders SET status=? WHERE id=?', [status, id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Order not found' });

    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    const io = req.app.get('io');
    if (io) io.emit('order_updated', rows[0]);

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM orders WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Order not found' });

    const io = req.app.get('io');
    if (io) io.emit('order_deleted', { id: Number(id) });

    res.json({ success: true, message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
