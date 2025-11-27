// app/api/guru/riwayat/route.js → 100% BENAR & LANGSUNG JALAN

import db from "@/lib/db";

export async function GET(request) {
  // Ambil ID guru dari header (wajib!)
  const guruId = request.headers.get("x-user-id");

  if (!guruId) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const [rows] = await db.query(
      `SELECT 
         p.id,
         p.siswa_id,
         p.topik,
         p.deskripsi,
         p.status,
         p.created_at,
         p.updated_at,
         u.name AS siswa_name,
         u.email AS siswa_email
       FROM pengajuan_konseling p
       JOIN users u ON p.siswa_id = u.id
       WHERE p.guru_id = ? 
         AND p.status IN ('diterima', 'ditolak')
       ORDER BY p.updated_at DESC, p.created_at DESC`,
      [guruId]
    );

    return Response.json({ 
      success: true, 
      riwayat: rows 
    });
  } catch (error) {
    console.error("Error fetch riwayat konseling:", error);
    return Response.json(
      { success: false, message: "Gagal memuat riwayat" },
      { status: 500 }
    );
  }
}