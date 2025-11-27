import { pool } from "@/lib/db";
const promisePool = pool.promise();

export async function POST(request) {
  try {
    const { id, status } = await request.json();

    if (!id || !["diterima", "ditolak"].includes(status)) {
      return Response.json({ success: false }, { status: 400 });
    }

    await promisePool.query(
      "UPDATE pengajuan_konseling SET status = ? WHERE id = ?",
      [status, id]
    );

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error update status:", error);
    return Response.json({ success: false }, { status: 500 });
  }
}