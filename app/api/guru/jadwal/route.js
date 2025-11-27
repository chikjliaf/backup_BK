import  db  from '@/lib/db';
import { NextResponse } from 'next/server';

const pool = db;

export async function POST(request) {
  try {
    // Ambil user ID dari header yang dikirim frontend
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: "Login dulu!" },
        { status: 401 }
      );
    }

    const user_id = parseInt(userId);

    // Optional: cek apakah user benar-benar guru
    const [userRows] = await pool.query(
      "SELECT id, role FROM users WHERE id = ?",
      [user_id]
    );
    if (userRows.length === 0 || userRows[0].role !== 'guru') {
      return NextResponse.json(
        { error: "Akses ditolak. Hanya guru!" },
        { status: 403 }
      );
    }

    const { hari, jam_mulai, jam_selesai } = await request.json();

    // Validasi simpel
    if (!hari || !jam_mulai || !jam_selesai) {
      return NextResponse.json(
        { error: "Semua field wajib diisi!" },
        { status: 400 }
      );
    }

    // Cek bentrok jadwal (biar guru nggak dobel slot)
    const [bentrok] = await pool.query(
      `SELECT id FROM jadwal 
       WHERE guru_id = ? AND hari = ? AND (
         (jam_mulai < ? AND jam_selesai > ?) OR
         (jam_mulai < ? AND jam_selesai > ?) OR  
         (jam_mulai >= ? AND jam_selesai <= ?)
       )`,
      [
        user_id, hari,
        jam_selesai, jam_mulai,
        jam_selesai, jam_mulai,
        jam_mulai, jam_selesai
      ]
    );

    if (bentrok.length > 0) {
      return NextResponse.json(
        { error: "Jadwal bentrok dengan slot yang sudah ada!" },
        { status: 400 }
      );
    }

    // Insert jadwal
    await pool.query(
      "INSERT INTO jadwal (guru_id, hari, jam_mulai, jam_selesai) VALUES (?, ?, ?, ?)",
      [user_id, hari, jam_mulai, jam_selesai]
    );

    return NextResponse.json({ success: true, message: "Jadwal berhasil ditambahkan!" });

  } catch (error) {
    console.error("Error tambah jadwal:", error);
    return NextResponse.json(
      { error: "Gagal tambah jadwal", details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: "Login dulu!" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    // Pastikan jadwal milik dia sendiri (biar nggak bisa hapus jadwal guru lain)
    const [rows] = await pool.query(
      "DELETE FROM jadwal WHERE id = ? AND guru_id = ?",
      [id, userId]
    );

    if (rows.affectedRows === 0) {
      return NextResponse.json({ error: "Jadwal tidak ditemukan atau bukan milik Anda" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error hapus jadwal:", error);
    return NextResponse.json({ error: "Gagal hapus jadwal" }, { status: 500 });
  }
}