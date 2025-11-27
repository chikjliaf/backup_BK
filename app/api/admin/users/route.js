import { pool } from "@/lib/db";  

const promisePool = pool.promise();

export async function GET() {
  try {
    const [rows] = await promisePool.query(`
      SELECT 
        u.id, 
        u.name, 
        u.email, 
        u.role, 
        u.created_at,
        gp.nip,
        gp.foto_profil,
        gp.motivasi,
        sp.kelas,
        sp.nis
      FROM users u
      LEFT JOIN guru_profiles gp ON u.id = gp.user_id
      LEFT JOIN siswa_profiles sp ON u.id = sp.user_id
      ORDER BY u.role DESC, u.created_at DESC
    `);

    return Response.json({ users: rows });
  } catch (error) {
    console.error("Error GET /api/admin/users:", error);
    return Response.json(
      { message: "Gagal ambil data", error: error.message },
      { status: 500 }
    );
  }
}