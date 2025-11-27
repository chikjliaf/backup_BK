import db from "@/lib/db";

export async function POST(request) {
  const { email } = await request.json();

  try {
    const [rows] = await db.query(
      "SELECT id, name, email, role FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return Response.json({ success: false, message: "Email tidak ditemukan" }, { status: 401 });
    }

    const user = rows[0];
    return Response.json({ success: true, user });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}