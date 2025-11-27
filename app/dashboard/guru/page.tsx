"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarPlus,
  Clock,
  Trash2,
  LogOut,
  User,
  Menu,
  MessageCircleHeart,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Users,
  Shield,
  GraduationCap,
  Activity,
  Loader2
} from "lucide-react";
import PengajuanCards from "./components/PengajuanCards";
import jsPDF from "jspdf";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [fotoProfil, setFotoProfil] = useState<string | null>(null);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) return;
    const parsed = JSON.parse(u);
    setUser(parsed);

    const loadFoto = async () => {
      try {
        const res = await fetch(`/api/guru/profil?user_id=${parsed.id}`);
        if (res.ok) {
          const data = await res.json();
          if (data.foto_profil) setFotoProfil(`/uploads/profiles/${data.foto_profil}`);
        }
      } catch {}
    };
    loadFoto();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-white/50 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition">
          <div className="relative w-16 h-16">
            <Image src="/logo-tb.png" alt="SMK Taruna Bhakti" fill className="object-contain" />
          </div>
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
              SMK Taruna Bhakti
            </h1>
            <div className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <span>Sistem BK Digital</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-blue-600 font-semibold">Online</span>
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-5">
          <Link 
            href="/dashboard/guru/profile" 
            className="flex items-center gap-3 hover:bg-gray-100/80 px-6 py-4 rounded-2xl transition-all group backdrop-blur-sm"
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg overflow-hidden">
                {fotoProfil ? (
                  <Image src={fotoProfil} alt="Foto" fill className="object-cover rounded-full" />
                ) : (
                  <span className="text-lg font-bold">{user?.name?.charAt(0).toUpperCase() || "U"}</span>
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
            </div>
            <span className="font-semibold text-gray-800 group-hover:text-cyan-600 transition">
              {user?.name || "Guru BK"}
            </span>
          </Link>

          <button 
            onClick={handleLogout} 
            className="bg-gradient-to-r from-rose-500 to-red-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all flex items-center gap-3 shadow-lg hover:shadow-2xl border border-rose-600/30"
          >
            <LogOut className="w-5 h-5" /> Keluar
          </button>
        </div>

        <button 
          onClick={() => setMobileOpen(!mobileOpen)} 
          className="md:hidden text-gray-700 p-3 rounded-2xl bg-white/70 backdrop-blur-sm shadow-lg"
        >
          <Menu className="w-7 h-7" />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-xl border-t border-white/50 p-6 space-y-5">
          <Link 
            href="/dashboard/guru/profile" 
            onClick={() => setMobileOpen(false)} 
            className="flex items-center gap-4 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl"
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl overflow-hidden">
                {fotoProfil ? (
                  <Image src={fotoProfil} alt="Foto" fill className="object-cover rounded-full" />
                ) : (
                  <span className="text-xl font-bold">{user?.name?.charAt(0).toUpperCase() || "U"}</span>
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <p className="font-semibold text-gray-800">{user?.name || "Guru BK"}</p>
              <p className="text-sm text-gray-500">Lihat Profil</p>
            </div>
          </Link>
          <button 
            onClick={handleLogout} 
            className="w-full bg-gradient-to-r from-rose-500 to-red-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl"
          >
            <LogOut className="w-5 h-5" /> Keluar
          </button>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="flex flex-col items-center md:items-start">
            <div className="relative w-24 h-24 mb-4">
              <Image src="/logo-tb.png" alt="SMK Taruna Bhakti" fill className="object-contain" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">SMK Taruna Bhakti</h3>
            <p className="text-sm text-gray-600 mt-1">Depok, Jawa Barat</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-cyan-600 mb-4">Layanan BK</h4>
            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-cyan-600 transition">Jadwal Konseling</li>
              <li className="hover:text-cyan-600 transition">Pengajuan Siswa</li>
              <li className="hover:text-cyan-600 transition">Riwayat Konseling</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-cyan-600 mb-4">Hubungi Kami</h4>
            <div className="space-y-4 text-gray-600 text-sm">
              <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-cyan-600 mt-0.5" /><p>Jl. Raya Pekapuran, Curug, Cimanggis, Depok</p></div>
              <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-cyan-600" /><span>(021) 8744810</span></div>
              <div className="flex items-center gap-3"><Mail className="w-5 h-5 text-cyan-600" /><span>taruna@smktarunabhakti.net</span></div>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500">Copyright © 2025 SMK Taruna Bhakti</p>
            <p className="text-xs text-gray-400 mt-1">By.Chikjliaf</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function GuruDashboard() {
  const [user, setUser] = useState<any>(null);
  const [pengajuan, setPengajuan] = useState<any[]>([]);
  const [jadwal, setJadwal] = useState<any[]>([]);
  const [riwayat, setRiwayat] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [hari, setHari] = useState("Senin");
  const [jamMulai, setJamMulai] = useState("08:00");
  const [jamSelesai, setJamSelesai] = useState("10:00");

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) {
      window.location.href = "/login";
      return;
    }
    const parsed = JSON.parse(u);
    setUser(parsed);
    loadData(parsed.id);
  }, []);

  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => loadData(user.id), 1500);
    return () => clearInterval(interval);
  }, [user]);

  const loadData = async (userId: number) => {
    try {
      const [pRes, jRes, rRes] = await Promise.all([
        fetch("/api/guru/pengajuan", { headers: { "x-user-id": userId.toString() }, cache: "no-store" }),
        fetch("/api/guru/jadwal/public", { headers: { "x-user-id": userId.toString() }, cache: "no-store" }),
        fetch("/api/guru/riwayat", { headers: { "x-user-id": userId.toString() }, cache: "no-store" }),
      ]);

      const p = pRes.ok ? await pRes.json() : null;
      const j = jRes.ok ? await jRes.json() : null;
      const r = rRes.ok ? await rRes.json() : null;

      setPengajuan(Array.isArray(p?.pengajuan) ? p.pengajuan : []);
      setJadwal(Array.isArray(j?.jadwal) ? j.jadwal : []);
      setRiwayat(Array.isArray(r?.riwayat) ? r.riwayat : []);
    } catch (error) {
      console.error("Gagal load data:", error);
    } finally {
      setLoading(false);
    }
  };

  const tambahJadwal = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/guru/jadwal", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": user!.id.toString() },
      body: JSON.stringify({ hari, jam_mulai: jamMulai, jam_selesai: jamSelesai }),
    });
    if (res.ok) {
      alert("Jadwal berhasil ditambahkan!");
      setHari("Senin"); setJamMulai("08:00"); setJamSelesai("10:00");
    }
  };

  const hapusJadwal = async (id: number) => {
    if (!confirm("Yakin hapus jadwal ini?")) return;
    const res = await fetch(`/api/guru/jadwal?id=${id}`, {
      method: "DELETE",
      headers: { "x-user-id": user!.id.toString() },
    });
    if (res.ok) alert("Jadwal dihapus!");
  };

  const generatePDF = (data: any) => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.setTextColor(30, 64, 175);
    doc.text("SMK TARUNA BHAKTI", 105, 20, { align: "center" });

    doc.setFontSize(16);
    doc.setTextColor(80, 80, 80);
    doc.text("Bukti Penerimaan Konseling", 105, 30, { align: "center" });

    doc.setDrawColor(30, 64, 175);
    doc.setLineWidth(1);
    doc.line(20, 35, 190, 35);

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Nama Siswa", 20, 50);
    doc.setFontSize(16);
    doc.setTextColor(30, 64, 175);
    doc.text(": " + (data.siswa_name || "Tidak diketahui"), 70, 50);

    const isiPengajuan = data.deskripsi || data.topik || "Tidak ada catatan";
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Topik Konseling", 20, 65);
    doc.setFontSize(13);
    doc.setTextColor(0);
    const splitText = doc.splitTextToSize(isiPengajuan, 120);
    doc.text(": " + splitText[0], 70, 65);
    if (splitText[1]) doc.text(splitText[1], 20, 75);
    if (splitText[2]) doc.text(splitText[2], 20, 85);

    doc.setFontSize(14);
    doc.text("Tanggal Pengajuan", 20, splitText.length > 1 ? 100 : 90);
    doc.text(": " + new Date(data.created_at).toLocaleDateString("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    }), 70, splitText.length > 1 ? 100 : 90);

    doc.setFontSize(14);
    doc.text("Status", 20, splitText.length > 1 ? 120 : 110);
    doc.setFontSize(26);
    doc.setTextColor(34, 139, 34);
    doc.text("DITERIMA", 70, splitText.length > 1 ? 120 : 110);

    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Dicetak pada: ${new Date().toLocaleString("id-ID")}`, 105, 150, { align: "center" });

    doc.save(`Bukti_Konseling_${data.siswa_name.replace(/\s+/g, "_")}.pdf`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-4xl font-bold text-blue-700 animate-pulse">Loading Dashboard...</div>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="pt-24 min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 lg:p-12 border border-white/50 shadow-2xl mb-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">
              <div className="flex flex-col items-center lg:items-start gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <GraduationCap className="w-9 h-9 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-700 via-cyan-600 to-emerald-600 bg-clip-text text-transparent leading-tight">
                      Halo, <span className="block lg:inline">{user?.name}</span>!
                    </h1>
                    <p className="text-lg text-gray-600 mt-2">
                      Guru Bimbingan Konseling • SMK Taruna Bhakti
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50/50 rounded-2xl p-6 border border-blue-200/50 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">{pengajuan.length}</p>
                    <p className="text-sm font-medium text-gray-600 mt-1">Pengajuan Aktif</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl p-6 border border-emerald-200/50 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
                    <CalendarPlus className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">{jadwal.length}</p>
                    <p className="text-sm font-medium text-gray-600 mt-1">Jadwal Tersedia</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50/50 rounded-2xl p-6 border border-purple-200/50 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600">
                    <MessageCircleHeart className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">{riwayat.length}</p>
                    <p className="text-sm font-medium text-gray-600 mt-1">Riwayat Konseling</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50/50 rounded-2xl p-6 border border-indigo-200/50 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">
                      {riwayat.filter(r => r.status === "diterima").length}
                    </p>
                    <p className="text-sm font-medium text-gray-600 mt-1">Siswa Dibimbing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 mb-10 border border-white/50 shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <CalendarPlus className="w-10 h-10 text-emerald-600" /> Tambah Jadwal Konseling
            </h2>
            <form onSubmit={tambahJadwal} className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <select value={hari} onChange={(e) => setHari(e.target.value)} className="px-6 py-4 bg-white/80 border-2 border-emerald-200 rounded-2xl text-lg font-medium focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/50">
                {["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"].map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
              <input type="time" value={jamMulai} onChange={(e) => setJamMulai(e.target.value)} required className="px-6 py-4 bg-white/80 border-2 border-emerald-200 rounded-2xl text-lg font-medium focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/50" />
              <input type="time" value={jamSelesai} onChange={(e) => setJamSelesai(e.target.value)} required className="px-6 py-4 bg-white/80 border-2 border-emerald-200 rounded-2xl text-lg font-medium focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/50" />
              <button type="submit" className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xl px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center gap-3 border border-emerald-600/30">
                <CalendarPlus className="w-6 h-6" /> Tambah Jadwal
              </button>
            </form>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 mb-10 border border-white/50 shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <Clock className="w-10 h-10 text-indigo-600" /> Jadwal Konseling Tersedia
            </h2>
            {jadwal.length === 0 ? (
              <p className="text-center text-gray-500 py-16 text-xl">Belum ada jadwal tersedia</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {jadwal.map((j) => (
                  <div key={j.id} className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
                    <h3 className="text-2xl font-bold text-indigo-800">{j.hari}</h3>
                    <p className="text-3xl font-extrabold text-blue-700 mt-3">
                      {j.jam_mulai?.slice(0, 5)} - {j.jam_selesai?.slice(0, 5)}
                    </p>
                    <button onClick={() => hapusJadwal(j.id)} className="mt-6 w-full bg-gradient-to-r from-rose-500 to-red-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105">
                      <Trash2 className="w-5 h-5" /> Hapus
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <PengajuanCards pengajuan={pengajuan} userId={user!.id.toString()} />

          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <MessageCircleHeart className="w-10 h-10 text-purple-600" />
              Riwayat Konseling
            </h2>

            {riwayat.length === 0 ? (
              <p className="text-center text-gray-500 py-12 text-xl">Belum ada riwayat konseling</p>
            ) : (
              <div className="space-y-6">
                {riwayat.map((r) => (
                  <div key={r.id} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 hover:shadow-lg transition-all">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="flex-1">
                        <p className="text-xl font-bold text-purple-800">{r.siswa_name}</p>
                        <p className="text-lg text-purple-700 mt-1">
                          TOPIK: {r.topik || r.deskripsi || "Tidak ada catatan"}
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          Diajukan pada: {new Date(r.created_at).toLocaleDateString("id-ID", {
                            weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
                          })}
                        </p>
                      </div>

                      <div className="text-right space-y-3">
                        <span className={`inline-block px-8 py-3 rounded-full text-white font-bold text-lg ${r.status === "diterima" ? "bg-gradient-to-r from-emerald-500 to-teal-600" : "bg-gradient-to-r from-rose-500 to-red-600"}`}>
                          {r.status.toUpperCase()}
                        </span>

                        {r.status === "diterima" && (
                          <button
                            onClick={() => generatePDF(r)}
                            className="block w-full mt-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-3 px-6 rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                          >
                            Download PDF
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}