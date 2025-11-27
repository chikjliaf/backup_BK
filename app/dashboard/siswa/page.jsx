"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Download, Clock, CheckCircle, XCircle, User, Calendar, MessageCircle } from "lucide-react";

export default function SiswaHomepage() {
  const [user, setUser] = useState(null);
  const [gurus, setGurus] = useState([]);
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingRiwayat, setLoadingRiwayat] = useState(true);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) {
      window.location.href = "/login";
      return;
    }
    const parsedUser = JSON.parse(u);
    setUser(parsedUser);

    fetch("/api/guru-list", { cache: "no-store" })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => {
        setGurus(data.gurus || []);
        setLoading(false);
      })
      .catch(() => setGurus([]));

    const fetchRiwayat = async () => {
      try {
        const res = await fetch(`/api/siswa/riwayat?userId=${parsedUser.id}`);
        const data = await res.json();
        setRiwayat(data.riwayat || []);
      } catch (err) {
        console.error("Gagal ambil riwayat:", err);
      } finally {
        setLoadingRiwayat(false);
      }
    };

    fetchRiwayat();
    const interval = setInterval(fetchRiwayat, 10000);
    return () => clearInterval(interval);
  }, []);

  const getStatusInfo = (status) => {
    switch (status) {
      case "pending":  return { color: "bg-yellow-100 text-yellow-800", icon: <Clock className="w-5 h-5" />, text: "Menunggu" };
      case "diterima": return { color: "bg-emerald-100 text-emerald-800", icon: <CheckCircle className="w-5 h-5" />, text: "Diterima" };
      case "ditolak":  return { color: "bg-red-100 text-red-800", icon: <XCircle className="w-5 h-5" />, text: "Ditolak" };
      case "selesai":  return { color: "bg-blue-100 text-blue-800", icon: <CheckCircle className="w-5 h-5" />, text: "Selesai" };
      default:         return { color: "bg-gray-100 text-gray-800", icon: null, text: status };
    }
  };

  return (
    <>
      <header className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Konseling BK</h1>
                <p className="text-blue-100">SMK Taruna Bhakti • Halo, {user?.name}</p>
              </div>
            </div>
            <button 
              onClick={() => { localStorage.clear(); window.location.href = "/login"; }}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl font-semibold transition-all flex items-center gap-2 border border-white/30"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent mb-4">
              Pilih Guru BK
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pilih guru bimbingan konseling yang tersedia untuk mengajukan sesi konseling
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
            {loading ? [...Array(6)].map((_, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 animate-pulse h-[520px]">
                <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl h-64 mb-6"></div>
                <div className="h-6 bg-gray-200 rounded-full mb-4"></div>
                <div className="h-5 bg-gray-200 rounded-full mb-2"></div>
                <div className="h-32 bg-gray-200 rounded-2xl"></div>
                <div className="h-12 bg-gray-200 rounded-2xl mt-8"></div>
              </div>
            )) : gurus.map((guru) => (
              <Link key={guru.id} href={`/dashboard/siswa/ajukan?guru=${guru.id}`} className="block group">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-white/50 hover:shadow-2xl hover:border-blue-200/50 transition-all duration-500 group-hover:-translate-y-2 h-full flex flex-col">
                  <div className="h-64 relative overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600">
                    {guru.foto_profil ? (
                      <Image 
                        src={`/uploads/profiles/${guru.foto_profil}`} 
                        alt={guru.name} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500" 
                        unoptimized 
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-500 to-cyan-600">
                        <span className="text-5xl font-black text-white drop-shadow-lg">
                          {guru.name.split(" ").map(n => n[0]).join("").toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-center">
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                          {guru.name}
                        </h3>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-gray-600 font-medium">NIP. {guru.nip || "-"}</p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50/50 rounded-2xl p-6 border border-blue-200/50">
                        <div className="flex items-center justify-center mb-4">
                          <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                          <span className="font-semibold text-blue-800 text-sm">Jadwal Tersedia</span>
                        </div>
                        <div className="max-h-32 overflow-y-auto space-y-3">
                          {guru.jadwal?.length > 0 ? guru.jadwal.map((j, i) => (
                            <div key={i} className="bg-white rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 text-center shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
                              <div className="font-medium">{j.hari}</div>
                              <div className="text-blue-600">{j.jam_mulai?.slice(0,5)} - {j.jam_selesai?.slice(0,5)}</div>
                            </div>
                          )) : (
                            <div className="text-center py-6">
                              <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                              <p className="text-gray-500 text-sm">Belum ada jadwal tersedia</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center gap-3 group-hover:scale-105">
                        <MessageCircle className="w-5 h-5" />
                        Ajukan Konseling
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 mb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Riwayat Konseling</h2>
                <p className="text-gray-600">Semua pengajuan konseling yang pernah kamu lakukan</p>
              </div>
            </div>

            {loadingRiwayat ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mb-6"></div>
                    <div className="space-y-3">
                      <div className="h-3 bg-gray-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : riwayat.length === 0 ? (
              <div className="text-center py-20">
                <div className="mx-auto w-32 h-32 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center mb-8 shadow-lg">
                  <MessageCircle className="w-16 h-16 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Belum Ada Riwayat</h3>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Ajukan konseling pertama kamu sekarang dan mulai dapatkan bimbingan dari guru BK terbaik
                </p>
                <div className="mt-8 flex justify-center">
                  <Link 
                    href="#gurus" 
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Ajukan Konseling Sekarang
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {riwayat.map((item) => {
                  const status = getStatusInfo(item.status);
                  return (
                    <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 overflow-hidden">
                      <div className={`px-6 py-4 ${status.color.replace('text-', 'bg-')}`}>
                        <div className="flex justify-between items-center">
                          <h3 className="font-semibold text-gray-900">{item.guru_name || "Guru BK"}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 ${status.color}`}>
                            {status.icon} {status.text}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Tanggal
                          </span>
                          <span className="font-medium text-gray-900">
                            {format(new Date(item.created_at), "dd MMM yyyy", { locale: id })}
                          </span>
                        </div>
                        
                        <div className="flex items-start justify-between">
                          <span className="text-gray-500 text-sm">Topik</span>
                          <span className="font-medium text-gray-900 text-sm max-w-[70%] break-words">
                            {item.topik || "Lainnya"}
                          </span>
                        </div>

                        {item.file_path && (
                          <a 
                            href={`/uploads/laporan/${item.file_path}`} 
                            download
                            className="block w-full text-center bg-gradient-to-r from-green-600 to-emerald-700 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-green-700 hover:to-emerald-800 transition-all flex items-center justify-center gap-2"
                          >
                            <Download className="w-4 h-4" />
                            Download Bukti Konseling
                          </a>
                        )}

                        {item.status === "pending" && (
                          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-4 border-l-4 border-l-yellow-500">
                            <p className="text-yellow-800 text-sm font-medium flex items-center justify-center gap-2">
                              <Clock className="w-4 h-4" />
                              Sedang diproses oleh guru BK
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-10 h-10" />
          </div>
          <blockquote className="text-2xl font-semibold max-w-3xl mx-auto mb-6">
            "Kamu tidak sendiri. Kami siap mendengarkan."
          </blockquote>
          <p className="text-blue-100 opacity-90">— Tim BK SMK Taruna Bhakti</p>
        </div>
      </footer>
    </>
  );
}