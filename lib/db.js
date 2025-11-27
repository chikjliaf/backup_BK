import mysql from 'mysql2';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'konseling_sekolah',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.getConnection((err, conn) => {
  if (err) console.error("DB GAGAL:", err.message);
  else {
    console.log("DB BERHASIL terkoneksi!");
    conn.release();
  }
});

export { pool };

export default pool.promise();