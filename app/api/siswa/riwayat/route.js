import db from "@/lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return Response.json({ riwayat: [] });
  }

  try {
    const [rows] = await db.query(`
      SELECT 
        p.id,
        p.topik,
        p.status,
        p.created_at,
        u.name AS guru_name,
        l.file_path
      FROM pengajuan_konseling p
      LEFT JOIN users u ON p.guru_id = u.id
      LEFT JOIN laporan_konseling l ON p.id = l.pengajuan_id
      WHERE p.siswa_id = ?
      ORDER BY p.created_at DESC
    `, [userId]);

    return Response.json({ riwayat: rows });
  } catch (error) {
    console.error(error);
    return Response.json({ riwayat: [] });
  }
}