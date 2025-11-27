// app/api/admin/users/[id]/route.js
import { pool } from "@/lib/db";
const promisePool = pool.promise();

export async function DELETE(request, { params }) {
  // WAJIB await params — ini kunci di Next.js 16!
  const { id } = await params;

  if (!id || isNaN(id)) {
    return Response.json({ message: "ID tidak valid" }, { status: 400 });
  }

  try {
    const [result] = await promisePool.query("DELETE FROM users WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return Response.json({ message: "User tidak ditemukan" }, { status: 404 });
    }

    return Response.json({ message: "User berhasil dihapus!" });
  } catch (error) {
    console.error("Error DELETE user:", error);
    return Response.json({ message: "Gagal hapus user" }, { status: 500 });
  }
}