"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { CheckCircle, Calendar, MessageCircle, User, Clock } from "lucide-react";

export default function AjukanKonseling() {
  const [user, setUser] = useState(null);
  const [guru, setGuru] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [showSuccessNotif, setShowSuccessNotif] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const guruId = searchParams.get("guru");

  const [form, setForm] = useState({
    topik: "",
    keluhan: "",
    jadwal_id: null, 
  });

  const topikOptions = [
    "Stres Belajar / Nilai Jelek",
    "Masalah dengan Teman / Bullying",
    "Masalah Cinta / Pacaran",
    "Masalah Keluarga",
    "Bingung Masa Depan / Karir",
    "Lainnya (Aku ceritain sendiri)",
  ];

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) {
      router.push("/login");
      return;
    }
    const parsed = JSON.parse(u);
    setUser(parsed);

    if (!guruId) {
      setMessage("Pilih guru dulu ya");
      setLoading(false);
      return;
    }

    fetch("/api/guru-list", { cache: "no-store" })
      .then(r => r.json())
      .then(d => {
        const selected = (d.gurus || []).find(g => g.id === Number(guruId));
        if (selected) {
          setGuru(selected);
        } else {
          setMessage("Guru tidak ditemukan");
        }
        setLoading(false);
      })
      .catch(() => {
        setMessage("Gagal memuat data guru");
        setLoading(false);
      });
  }, [guruId, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.topik) return setMessage("Pilih topik dulu ya");
    if (!form.keluhan.trim()) return setMessage("Ceritain keluhanmu dong...");
    if (!form.jadwal_id) return setMessage("Pilih jadwal yang kamu mau ya");

    setSubmitting(true);
    setMessage("");

    try {
      const res = await fetch("/api/konseling/ajukan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siswa_id: user.id,
          guru_id: Number(guruId),
          topik: form.topik,
          deskripsi: form.keluhan.trim(),
          jadwal_id: form.jadwal_id,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setShowSuccessNotif(true);
        setMessage("Pengajuan berhasil! Guru BK akan hubungi kamu sesuai jadwal pilihanmu");
        setForm({ topik: "", keluhan: "", jadwal_id: null });

        setTimeout(() => {
          router.push("/dashboard/siswa");
        }, 3000);
      } else {
        setMessage(data.message || "Gagal mengajukan");
      }
    } catch (err) {
      setMessage("Jaringan error, coba lagi ya");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="max-w-md w-full mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="inline-block w-12 h-12 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-6"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Memuat data konseling</h3>
            <p className="text-gray-600">Mohon tunggu sebentar...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!guru) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12">
        <div className="max-w-md w-full mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border p-12 text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="w-10 h-10 text-red-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{message || "Guru tidak ditemukan"}</h3>
            <p className="text-gray-600 mb-8">Silakan pilih guru BK dari dashboard</p>
            <button 
              onClick={() => router.push("/dashboard/siswa")}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Kembali ke Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 border-4 border-white shadow-lg">
                {guru.foto_profil ? (
                  <Image
                    src={`/uploads/profiles/${guru.foto_profil}`}
                    alt={guru.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-cyan-700 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {guru.name.split(" ")[0][0]}
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Konsultasi dengan</h1>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                {guru.name}
              </h2>
              <p className="text-gray-600 mt-2">Silakan pilih jadwal dan isi formulir di bawah ini</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:p-8">
          
          {message && (
            <div className={`p-4 rounded-xl mb-6 border-l-4 ${
              message.includes("berhasil") 
                ? "bg-green-50 border-green-400 text-green-800" 
                : "bg-red-50 border-red-400 text-red-800"
            }`}>
              <p className="font-medium">{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            <div>
              <h3 className="flex items-center gap-3 text-lg font-semibold text-gray-900 mb-5">
                <Calendar className="w-5 h-5 text-blue-600" />
                Pilih Jadwal Konsultasi
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {guru.jadwal?.length > 0 ? (
                  guru.jadwal.map((j) => (
                    <label key={j.id} className="cursor-pointer group">
                      <input
                        type="radio"
                        name="jadwal"
                        value={j.id}
                        checked={form.jadwal_id === j.id}
                        onChange={() => setForm({ ...form, jadwal_id: j.id })}
                        className="sr-only"
                        required
                      />
                      <div className={`relative p-5 rounded-xl border-2 transition-all duration-300 ${
                        form.jadwal_id === j.id
                          ? "border-blue-500 bg-blue-50 shadow-sm ring-1 ring-blue-100" 
                          : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
                      }`}>
                        {form.jadwal_id === j.id && (
                          <div className="absolute -top-2 left-3 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                            TERPILIH
                          </div>
                        )}
                        <div className="font-semibold text-gray-900 text-sm capitalize">{j.hari}</div>
                        <div className="text-lg font-bold text-blue-600 mt-1">
                          {j.jam_mulai?.slice(0,5)} - {j.jam_selesai?.slice(0,5)}
                        </div>
                        {form.jadwal_id === j.id && (
                          <CheckCircle className="w-5 h-5 text-blue-500 absolute -top-3 -right-3 bg-white rounded-full p-1 shadow-sm" />
                        )}
                      </div>
                    </label>
                  ))
                ) : (
                  <div className="col-span-full p-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 text-center">
                    <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Belum ada jadwal tersedia</p>
                    <p className="text-sm text-gray-500 mt-1">Hubungi guru BK secara langsung</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-3 text-lg font-semibold text-gray-900 mb-5">
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                Pilih Topik Konsultasi
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {topikOptions.map((topik) => (
                  <label key={topik} className="cursor-pointer group">
                    <input
                      type="radio"
                      name="topik"
                      value={topik}
                      checked={form.topik === topik}
                      onChange={(e) => setForm({ ...form, topik: e.target.value })}
                      className="sr-only"
                      required
                    />
                    <div className={`p-5 rounded-xl border-2 transition-all duration-300 ${
                      form.topik === topik
                        ? "border-emerald-500 bg-emerald-50 shadow-sm ring-1 ring-emerald-100" 
                        : "border-gray-200 hover:border-emerald-300 hover:shadow-sm"
                    }`}>
                      {form.topik === topik && (
                        <div className="absolute -top-2 left-3 bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium">
                          TERPILIH
                        </div>
                      )}
                      <p className="text-sm font-medium text-gray-700 leading-tight line-clamp-3 group-hover:text-emerald-700">
                        {topik}
                      </p>
                      {form.topik === topik && (
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-3 mx-auto" />
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-3 text-lg font-semibold text-gray-900 mb-5">
                <MessageCircle className="w-5 h-5 text-indigo-600" />
                Ceritakan Keluhanmu
              </h3>
              <div className="relative">
                <textarea
                  value={form.keluhan}
                  onChange={(e) => setForm({ ...form, keluhan: e.target.value })}
                  rows={6}
                  required
                  placeholder="Ceritakan dengan detail apa yang sedang kamu rasakan. Guru BK siap mendengarkan tanpa menghakimi..."
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 resize-none text-base placeholder-gray-500 transition-all duration-300"
                />
                <div className="absolute bottom-3 right-4 text-sm text-gray-500">
                  {form.keluhan.length}/1000
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={submitting || !form.jadwal_id || !form.topik || !form.keluhan.trim()}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-semibold text-lg shadow-md hover:shadow-lg hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-blue-200/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-sm flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Mengirim...
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    Kirim Pengajuan Konseling
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border">
          <blockquote className="text-lg font-medium text-gray-700 italic">
            "Kamu tidak sendirian. Guru BK siap mendengarkan dan membantu."
          </blockquote>
          <p className="text-sm text-blue-600 font-medium mt-3">— Tim BK SMK Taruna Bhakti</p>
        </div>
      </div>

      {showSuccessNotif && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Berhasil Diajukan!</h3>
              <p className="text-gray-600 mb-6">
                Guru BK akan menghubungi kamu sesuai jadwal yang dipilih
              </p>
              <div className="w-full bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-sm font-medium text-green-800">
                  🔄 Redirect otomatis dalam 3 detik...
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}