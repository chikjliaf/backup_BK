import { writeFile } from "fs/promises";
import path from "path";

import  db  from "@/lib/db";   

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("user_id");

  if (!userId) return new Response("Missing user_id", { status: 400 });

  try {
    const [rows] = await db.query("SELECT * FROM guru_profiles WHERE user_id = ?", [userId]);
    const profil = rows[0] || { foto_profil: null, motivasi: "" };

    return Response.json(profil);   
  } catch (err) {
    console.error(err);
    return new Response("Error", { status: 500 });
  }
}

export async function POST(request) {
  const userId = request.headers.get("x-user-id");
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const formData = await request.formData();
  const foto = formData.get("foto");
  const motivasi = formData.get("motivasi") || "";

  let fotoName = null;

  if (foto && foto instanceof File && foto.size > 0) {  
    const buffer = Buffer.from(await foto.arrayBuffer());
    fotoName = `guru-${userId}-${Date.now()}${path.extname(foto.name)}`;
    const filepath = path.join(process.cwd(), "public", "uploads", "profiles", fotoName);
    await writeFile(filepath, buffer);
  }

  try {
    const [existing] = await db.query("SELECT id FROM guru_profiles WHERE user_id = ?", [userId]);

    if (existing.length > 0) {
      await db.query(
        "UPDATE guru_profiles SET foto_profil = ?, motivasi = ? WHERE user_id = ?",
        [fotoName, motivasi, userId]
      );
    } else {
      await db.query(
        "INSERT INTO guru_profiles (user_id, foto_profil, motivasi) VALUES (?, ?, ?)",
        [userId, fotoName, motivasi]
      );
    }

    return Response.json({ 
      success: true, 
      foto_profil: fotoName 
        ? `/uploads/profiles/${fotoName}`  
        : null 
    });
  } catch (err) {
    console.error(err);
    return new Response("Gagal simpan ke database", { status: 500 });
  }
}