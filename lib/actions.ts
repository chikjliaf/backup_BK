"use server";

import db from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function acceptSubmission(id: number, userId: number) {
  try {
    const result = await db.execute(
      `UPDATE pengajuan_konseling 
       SET status = 'diterima', updated_at = NOW() 
       WHERE id = ? AND guru_id = ? AND status = 'pending'`,
      [id, userId]
    );

    // @ts-ignore – biar TypeScript diem
    if ((result as any)[0]?.affectedRows > 0) {
      revalidatePath("/dashboard/guru", "layout");
    }
  } catch (error) {
    console.error("Error accept pengajuan:", error);
  }
}

export async function declineSubmission(id: number, userId: number) {
  try {
    const result = await db.execute(
      `UPDATE pengajuan_konseling 
       SET status = 'ditolak', updated_at = NOW() 
       WHERE id = ? AND guru_id = ? AND status = 'pending'`,
      [id, userId]
    );

    // @ts-ignore
    if ((result as any)[0]?.affectedRows > 0) {
      revalidatePath("/dashboard/guru", "layout");
    }
  } catch (error) {
    console.error("Error tolak pengajuan:", error);
  }
}