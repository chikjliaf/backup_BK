// app/api/guru/pengajuan/[id]/route.js

import db from "@/lib/db";

export async function PATCH(request, { params }) {
  const { id } = params;

  try {
    const { status } = await request.json();

    // Validasi status
    if (!["diterima", "ditolak"].includes(status)) {
      return Response.json(
        { success: false, message: "Status harus 'diterima' atau 'ditolak'" },
        { status: 400 }
      );
    }

    // Cek user dari header (biar aman)
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Update status — cuma yang punya guru ini
    const [result] = await db.query(
      `UPDATE pengajuan_konseling 
       SET status = ? 
       WHERE id = ? AND guru_id = ?`,
      [status, id, userId]
    );

    if (result.affectedRows === 0) {
      return Response.json(
        { success: false, message: "Pengajuan tidak ditemukan atau bukan milik Anda" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: status === "diterima" 
        ? "Pengajuan berhasil diterima!" 
        : "Pengajuan ditolak"
    });

  } catch (error) {
    console.error("Error update status pengajuan:", error);
    return Response.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}