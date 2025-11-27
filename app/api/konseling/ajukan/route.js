import db from "@/lib/db";

export async function POST(request) {
  console.log("API /api/konseling/ajukan DIPANGGIL");

  try {
    const body = await request.json();
    console.log("Body diterima:", body);

    const siswa_id = Number(body.siswa_id);
    const guru_id = Number(body.guru_id);
    const topik = body.topik || "Lainnya";
    let deskripsi = String(body.deskripsi || body.keluhan || "").trim();
    const jadwal_id = body.jadwal_id ? Number(body.jadwal_id) : null;

    if (!siswa_id || !guru_id || !deskripsi) {
      return Response.json(
        { success: false, message: "Data tidak lengkap" },
        { status: 400 }
      );
    }

    if (jadwal_id) {
      const [jadwalRows] = await db.query(
        "SELECT hari, jam_mulai, jam_selesai FROM jadwal WHERE id = ? AND guru_id = ?",
        [jadwal_id, guru_id]
      );

      if (jadwalRows.length > 0) {
        const j = jadwalRows[0];
        const jadwalText = `${j.hari} pukul ${j.jam_mulai.slice(0,5)} - ${j.jam_selesai.slice(0,5)}`;
        deskripsi = `JADWAL YANG DIPILIH: ${jadwalText}\n\n${deskripsi}`;
      }
    }

    const [result] = await db.query(
      `INSERT INTO pengajuan_konseling 
       (siswa_id, guru_id, topik, deskripsi, status, created_at) 
       VALUES (?, ?, ?, ?, 'pending', NOW())`,
      [siswa_id, guru_id, topik, deskripsi]
    );

    console.log("Pengajuan berhasil masuk! ID:", result.insertId);

    return Response.json({
      success: true,
      message: "Pengajuan berhasil dikirim! Guru BK akan segera menghubungi kamu"
    });

  } catch (error) {
    console.error("ERROR DI API AJUKAN:", error);
    return Response.json(
      { success: false, message: "Gagal mengajukan", error: error.message },
      { status: 500 }
    );
  }
}