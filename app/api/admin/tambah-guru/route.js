import { pool } from "@/lib/db";
import bcrypt from "bcryptjs";

const promisePool = pool.promise();

export async function POST(request) {
  try {
    const { name, email, password, nip } = await request.json();

    if (!name || !email || !password || !nip) {
      return Response.json({ message: "Semua field wajib diisi" }, { status: 400 });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const [userResult] = await promisePool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'guru')",
      [name, email.toLowerCase(), hashedPassword]
    );

    await promisePool.query(
      "INSERT INTO guru_profiles (user_id, nip) VALUES (?, ?)",
      [userResult.insertId, nip]
    );

    return Response.json({ message: "Guru BK berhasil ditambahkan!" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return Response.json({ message: "Email atau NIP sudah digunakan" }, { status: 400 });
    }
    console.error("Error tambah guru:", error);
    return Response.json({ message: "Server error" }, { status: 500 });
  }
}