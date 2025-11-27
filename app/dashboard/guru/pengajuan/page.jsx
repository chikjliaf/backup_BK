"use client";

import { useState, useEffect } from "react";

export default function GuruPengajuan() {
  const [pengajuan, setPengajuan] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPengajuan = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/guru/pengajuan", {
      headers: { "x-user-id": localStorage.getItem("userId") || "" }
    });
    const data = await res.json();
    setPengajuan(data.pengajuan || []);
    setLoading(false);
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.role !== "guru") {
      window.location.href = "/login";
      return;
    }
    localStorage.setItem("userId", user.id);
    fetchPengajuan();
  }, []);

  const handleStatus = async (id, status) => {
    await fetch(`/api/guru/pengajuan/${id}`, {
      method: "PATCH",
      headers: { 
        "Content-Type": "application/json",
        "x-user-id": localStorage.getItem("userId")
      },
      body: JSON.stringify({ status })
    });
    fetchPengajuan();
  };

  if (loading) return <div className="text-center py-20 text-4xl">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 p-10">
      <h1 className="text-5xl font-bold text-cyan-800 text-center mb-10">Pengajuan Konseling</h1>
      
      {pengajuan.length === 0 ? (
        <p className="text-center text-3xl text-gray-600">Belum ada pengajuan</p>
      ) : (
        <div className="grid gap-8 max-w-6xl mx-auto">
          {pengajuan.map(p => (
            <div key={p.id} className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-cyan-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-cyan-800">{p.siswa_name}</h3>
                  <p className="text-xl text-gray-600">Kelas {p.kelas || "?"}</p>
                </div>
                <span className={`px-8 py-4 rounded-full text-2xl font-bold ${
                  p.status === "pending" ? "bg-yellow-200 text-yellow-800" :
                  p.status === "diterima" ? "bg-green-200 text-green-800" :
                  "bg-red-200 text-red-800"
                }`}>
                  {p.status.toUpperCase()}
                </span>
              </div>
              
              <div className="bg-gray-50 p-8 rounded-2xl mb-6 text-xl leading-relaxed whitespace-pre-wrap">
                {p.keluhan}
              </div>

              {p.tanggal_preferensi && (
                <p className="text-xl mb-6">Preferensi: {p.tanggal_preferensi} jam {p.jam_preferensi}</p>
              )}

              {p.status === "pending" && (
                <div className="flex gap-6 justify-center">
                  <button
                    onClick={() => handleStatus(p.id, "diterima")}
                    className="bg-green-600 hover:bg-green-700 text-white px-12 py-6 rounded-full text-2xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-110 transition"
                  >
                    TERIMA
                  </button>
                  <button
                    onClick={() => handleStatus(p.id, "ditolak")}
                    className="bg-red-600 hover:bg-red-700 text-white px-12 py-6 rounded-full text-2xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-110 transition"
                  >
                    TOLAK
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}