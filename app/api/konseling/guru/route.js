import { pool } from "@/lib/db";
const promisePool = pool.promise();

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const guru_id = searchParams.get("guru_id");

  if (!guru_id) {
    return Response.json({ pengajuan: [] });
  }

  try {
    const [rows] = await promisePool.query(`
      SELECT 
        p.*,
        u.name AS siswa_name,
        sp.kelas
      FROM pengajuan_konseling p
      JOIN users u ON p.siswa_id = u.id
      LEFT JOIN siswa_profiles sp ON u.id = sp.user_id
      WHERE p.guru_id = ?
      ORDER BY p.created_at DESC
    `, [guru_id]);

    return Response.json({ pengajuan: rows });
  } catch (error) {
    console.error("Error ambil pengajuan:", error);
    return Response.json({ pengajuan: [] });
  }
}