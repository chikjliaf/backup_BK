// app/api/guru/pengajuan/route.js → FINAL VERSION (LANGSUNG JADI!)

import db from "@/lib/db";

export async function GET(request) {
  // AMBIL ID GURU DARI HEADER (WAJIB!)
  const guruId = request.headers.get("x-user-id");

  // Kalau nggak ada login → blokir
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
         p.guru_id,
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
       ORDER BY 
         CASE WHEN p.status = 'pending' THEN 0 ELSE 1 END,
         p.created_at DESC`,
      [guruId]
    );

    return Response.json({ 
      success: true, 
      pengajuan: rows 
    });
  } catch (error) {
    console.error("Error fetch pengajuan guru:", error);
    return Response.json(
      { success: false, message: "Gagal memuat pengajuan" },
      { status: 500 }
    );
  }
}