import db from "@/lib/db"; 
import bcrypt from "bcryptjs";

export async function POST(req) {
  let connection;
  try {
    const { name, email, password, nis, kelas } = await req.json();

    if (!name || !email || !password || !nis || !kelas) {
      return Response.json(
        { message: "Semua field wajib diisi!" },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanNis = nis.trim();
    const cleanKelas = kelas.trim();

    connection = await db.getConnection(); 
    await connection.beginTransaction();

    const [existing] = await connection.query(
      "SELECT id FROM users WHERE email = ?",
      [cleanEmail]
    );

    if (existing.length > 0) {
      await connection.rollback();
      return Response.json(
        { message: "Email sudah terdaftar!" },
        { status: 400 }
      );
    }

    const password_hash = await bcrypt.hash(password, 10);

    const [userResult] = await connection.query(
      `INSERT INTO users (name, email, password_hash, role, created_at) 
       VALUES (?, ?, ?, 'siswa', NOW())`,
      [cleanName, cleanEmail, password_hash]
    );

    const userId = userResult.insertId;

    await connection.query(
      `INSERT INTO siswa_profiles (user_id, nis, kelas, created_at) 
       VALUES (?, ?, ?, NOW())`,
      [userId, cleanNis, cleanKelas]
    );

    await connection.commit();

    return Response.json(
      { message: "Registrasi berhasil! Silakan login." },
      { status: 201 }
    );
  } catch (error) {
    if (connection) await connection.rollback();

    console.error("REGISTER ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return Response.json(
        { message: "Email atau NIS sudah terdaftar!" },
        { status: 400 }
      );
    }

    if (error.code === "ER_NO_SUCH_TABLE") {
      return Response.json(
        { message: "Tabel database belum dibuat. Hubungi admin!" },
        { status: 500 }
      );
    }

    if (error.code === "ER_BAD_FIELD_ERROR") {
      return Response.json(
        { message: "Kolom di database tidak sesuai. Perbaiki tabel siswa_profiles!" },
        { status: 500 }
      );
    }

    return Response.json(
      { message: "Server error, coba lagi nanti." },
      { status: 500 }
    );
  } finally {
    if (connection) connection.release();
  }
}