// app/dashboard/guru/laporan/[id]/page.js
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LaporanPage({ params }) {
  const [hasil, setHasil] = useState("");
  const [catatan, setCatatan] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/guru/laporan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pengajuan_id: params.id, hasil, catatan })
    });
    alert("Laporan tersimpan! PDF otomatis ter-generate");
    router.push("/dashboard/guru/riwayat");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-10">
        <h1 className="text-4xl font-bold text-green-700 mb-8 text-center">Isi Laporan Konseling</h1>
        <form onSubmit={handleSubmit} className="space-y-8">
          <textarea placeholder="Hasil Konseling" value={hasil} onChange={e => setHasil(e.target.value)} required className="w-full h-40 px-6 py-4 rounded-xl border-2 text-lg" />
          <textarea placeholder="Catatan Tambahan" value={catatan} onChange={e => setCatatan(e.target.value)} className="w-full h-32 px-6 py-4 rounded-xl border-2 text-lg" />
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-6 rounded-xl font-bold text-2xl">
            Simpan & Generate PDF
          </button>
        </form>
      </div>
    </div>
  );
}