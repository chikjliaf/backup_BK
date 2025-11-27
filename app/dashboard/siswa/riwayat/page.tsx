"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Download, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export default function RiwayatKonseling() {
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) {
      window.location.href = "/login";
      return;
    }
    const parsedUser = JSON.parse(u);
    setUser(parsedUser);

    const fetchRiwayat = async () => {
      if (!parsedUser?.id) return;

      try {
        const res = await fetch(`/api/siswa/riwayat?userId=${parsedUser.id}`);
        const data = await res.json();
        setRiwayat(data.riwayat || []);
      } catch (err) {
        console.error("Gagal ambil riwayat:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRiwayat();
    const interval = setInterval(fetchRiwayat, 8000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "diterima": return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "ditolak": return "bg-red-100 text-red-800 border-red-300";
      case "selesai": return "bg-blue-100 text-blue-800 border-blue-300";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-5 h-5" />;
      case "diterima": return <CheckCircle className="w-5 h-5" />;
      case "ditolak": return <XCircle className="w-5 h-5" />;
      case "selesai": return <CheckCircle className="w-5 h-5" />;
      default: return <AlertCircle className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center">
        <div className="text-4xl font-bold text-cyan-800 animate-pulse">Memuat riwayat...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-700">
            Riwayat Konselingku
          </h1>
          <p className="text-xl text-cyan-700 mt-4">Semua curhatanmu tersimpan dengan aman di sini</p>
        </div>

        {riwayat.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-2xl p-16 text-center border-4 border-cyan-200">
            <div className="text-9xl mb-8">Empty</div>
            <p className="text-3xl font-bold text-gray-600">Belum ada riwayat konseling</p>
            <p className="text-xl text-gray-500 mt-4">Ketika kamu mengajukan konseling, semua akan muncul di sini</p>
            <a
              href="/dashboard/siswa/ajukan"
              className="mt-8 inline-block bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-bold text-xl py-5 px-12 rounded-full shadow-xl hover:scale-105 transition"
            >
              Ajukan Konseling Sekarang
            </a>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {riwayat.map((item: any) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-cyan-100 hover:border-cyan-400 transition-all duration-300 transform hover:scale-105"
              >
                <div className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">{item.guru_name || "Guru BK"}</h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 flex items-center gap-2 ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      {item.status === "pending" ? "Menunggu" :
                       item.status === "diterima" ? "Diterima" :
                       item.status === "ditolak" ? "Ditolak" : "Selesai"}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Tanggal Pengajuan</p>
                    <p className="text-lg font-semibold">
                      {format(new Date(item.created_at), "EEEE, dd MMMM yyyy", { locale: id })}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Topik</p>
                    <p className="font-medium">{item.topik || "Lainnya"}</p>
                  </div>

                  {/* Tombol Download PDF kalau sudah ada laporan */}
                  {item.file_path && (
                    <a
                      href={`/uploads/laporan/${item.file_path}`}
                      download
                      className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition"
                    >
                      <Download className="w-6 h-6" />
                      Download Bukti Konseling (PDF)
                    </a>
                  )}

                  {item.status === "pending" && (
                    <p className="text-center text-yellow-600 font-medium italic">
                      Tunggu ya, guru BK sedang membaca ceritamu...
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}