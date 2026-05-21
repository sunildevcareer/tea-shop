const pool = require('./db');

async function initDB() {
  const conn = await pool.getConnection();
  try {
    await conn.query(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        category ENUM('tea','snack','combo') NOT NULL DEFAULT 'tea',
        image VARCHAR(255) DEFAULT '🍵',
        availability TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        item_name VARCHAR(100) NOT NULL,
        item_id INT,
        quantity INT NOT NULL DEFAULT 1,
        total_price DECIMAL(10,2) NOT NULL,
        table_number VARCHAR(10) NOT NULL,
        status ENUM('pending','preparing','completed') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (item_id) REFERENCES menu_items(id) ON DELETE SET NULL
      )
    `);

    const [rows] = await conn.query('SELECT COUNT(*) as count FROM menu_items');
    if (rows[0].count === 0) {
      await conn.query(`
        INSERT INTO menu_items (name, description, price, category, image) VALUES
        ('Matcha Latte', 'Premium ceremonial grade matcha with steamed milk', 220.00, 'tea', '🍵'),
        ('Earl Grey', 'Classic bergamot infused black tea', 160.00, 'tea', '☕'),
        ('Jasmine Pearl', 'Hand-rolled jasmine scented green tea', 180.00, 'tea', '🌸'),
        ('Chai Spice', 'Aromatic spiced Indian masala chai', 200.00, 'tea', '🫖'),
        ('Mochi Bites', 'Soft Japanese rice cake with sweet filling', 140.00, 'snack', '🍡'),
        ('Honey Toast', 'Thick toast with honey butter and fresh fruits', 180.00, 'snack', '🍞'),
        ('Sesame Cookie', 'Crispy homemade sesame cookies', 100.00, 'snack', '🍪'),
        ('Matcha + Mochi', 'Matcha latte paired with mochi bites', 300.00, 'combo', '🎁'),
        ('Earl + Toast', 'Earl grey tea with honey toast', 280.00, 'combo', '🎀')
      `);
      console.log('✅ Menu items seeded');
    }

    console.log('✅ Database tables ready');
  } finally {
    conn.release();
  }
}

module.exports = initDB;
