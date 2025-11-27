// app/api/guru/jadwal/public/route.js
import db from "@/lib/db";

export async function GET(request) {
  const userId = request.headers.get('x-user-id');
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const [rows] = await db.query(
    `SELECT id, hari, jam_mulai, jam_selesai 
     FROM jadwal 
     WHERE guru_id = ? 
     ORDER BY FIELD(hari, 'Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'), jam_mulai ASC`,
    [userId]
  );

  return Response.json({ jadwal: rows });
}