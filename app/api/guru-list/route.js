import db from "@/lib/db";

export const GET = async () => {
  try {
    const [gurus] = await db.query(`
      SELECT u.id, u.name, gp.nip, gp.foto_profil
      FROM users u
      LEFT JOIN guru_profiles gp ON u.id = gp.user_id
      WHERE u.role = 'guru'
      ORDER BY u.name
    `);

    const result = await Promise.all(
      gurus.map(async (g) => {
        const [jadwal] = await db.query(
          `SELECT id, hari, jam_mulai, jam_selesai FROM jadwal WHERE guru_id = ? 
           ORDER BY FIELD(hari,'Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu')`,
          [g.id]
        );
        return { ...g, jadwal };
      })
    );

    return Response.json({ gurus: result });
  } catch (e) {
    return Response.json({ gurus: [] });
  }
};