const bcrypt = require('bcryptjs');
const pool = require('./src/config/db');

async function testLogin() {
  try {
    console.log('Testing DB connection...');
    
    // Delete old user
    await pool.query("DELETE FROM usuarios WHERE email = 'admin@botica.com'");
    
    // Create fresh admin with correct hash
    const hash = await bcrypt.hash('admin123', 10);
    const result = await pool.query("INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, 'admin')", 
      ['Admin', 'admin@botica.com', hash]);
    
    console.log('✅ Admin created ID:', result[0].insertId);
    console.log('✅ Password: admin123 OK');
    console.log('Run npm run dev and login now!');
  } catch (e) {
    console.error('ERROR:', e.code, e.message);
    if (e.code === 'ER_NO_SUCH_TABLE') {
      console.log('ERROR: Tables missing. Run railway-clean.sql in Railway Query tab first');
    }
  }
}

testLogin();
