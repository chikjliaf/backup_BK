"use client";

import { useState, useEffect } from "react";
import { 
  Users, 
  UserPlus, 
  LogOut, 
  Loader2, 
  Trash2, 
  Shield, 
  GraduationCap, 
  Mail, 
  User,
  Settings,
  BarChart3,
  Activity,
  MapPin,
  Phone,
  Instagram
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    nip: "",
  });

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);
    }
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) throw new Error("Gagal ambil data user");
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      console.error("Error fetch users:", err);
      alert("Gagal memuat data pengguna! Cek koneksi atau API.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/tambah-guru", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Guru BK berhasil ditambahkan!");
        setForm({ name: "", email: "", password: "", nip: "" });
        fetchUsers();
      } else {
        setMessage(data.message || "Gagal menambah guru");
      }
    } catch (err) {
      setMessage("Jaringan error! Cek internet atau server.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("YAKIN BANGET HAPUS USER INI?\n\nTindakan ini PERMANEN dan TIDAK BISA DIBALIK!")) return;

    setDeletingId(id);

    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Gagal hapus user");
      }

      setUsers(users.filter((u) => u.id !== id));
      alert("User berhasil dihapus dari database!");
    } catch (err) {
      console.error("Error delete user:", err);
      alert("Gagal hapus user: " + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const currentUserId = user?.id;

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const stats = [
    { icon: Users, value: users.length, label: "Total Pengguna", color: "from-blue-500 to-cyan-600" },
    { icon: GraduationCap, value: users.filter(u => u.role === "guru").length, label: "Guru BK", color: "from-emerald-500 to-teal-600" },
    { icon: Shield, value: users.filter(u => u.role === "admin").length, label: "Admin", color: "from-purple-500 to-pink-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white/80 backdrop-blur-2xl border-b border-white/50 sticky top-0 z-40 shadow-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Activity className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                  Dashboard Admin BK
                </h1>
                <div className="text-sm font-medium text-gray-600 mt-1 flex items-center gap-2">
                  <span>SMK Taruna Bhakti</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-blue-600 font-semibold">Online</span>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="group flex items-center gap-3 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 border border-rose-600/30"
            >
              <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              Keluar
            </motion.button>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12 lg:space-y-16">
        
        {!loading && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl hover:shadow-3xl hover:bg-white/90 transition-all duration-500"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">{stat.value}</p>
                    <p className="text-sm font-medium text-gray-600 mt-1">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 lg:p-12 border border-white/50 shadow-2xl hover:shadow-3xl transition-all duration-500"
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl">
                <UserPlus className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-gray-900">Tambah Guru BK Baru</h2>
                <p className="text-gray-600 mt-1">Buat akun guru BK untuk mengakses sistem</p>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {message && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className={`p-6 rounded-2xl text-center mb-8 text-lg font-bold border-2 shadow-lg ${
                  message.includes("berhasil")
                    ? "bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-800 border-emerald-200"
                    : "bg-gradient-to-r from-rose-50 to-red-50 text-rose-800 border-rose-200"
                }`}
              >
                {message}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  Nama Lengkap Guru
                </label>
                <input 
                  name="name" 
                  value={form.name} 
                  onChange={handleChange} 
                  required 
                  className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100/50 bg-white/80 backdrop-blur-sm text-lg font-medium transition-all duration-300 hover:border-gray-300" 
                  placeholder="Contoh: Ika Sari, S.Pd"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  Email Institusi
                </label>
                <input 
                  name="email" 
                  type="email" 
                  value={form.email} 
                  onChange={handleChange} 
                  required 
                  className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100/50 bg-white/80 backdrop-blur-sm text-lg font-medium transition-all duration-300 hover:border-gray-300" 
                  placeholder="Contoh: ika@smktarunabhakti.sch.id"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Settings className="w-4 h-4 text-blue-600" />
                  NIP Guru
                </label>
                <input 
                  name="nip" 
                  value={form.nip} 
                  onChange={handleChange} 
                  required 
                  className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100/50 bg-white/80 backdrop-blur-sm text-lg font-medium transition-all duration-300 hover:border-gray-300" 
                  placeholder="Contoh: 196912121998021001"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Password
                </label>
                <input 
                  name="password" 
                  type="password" 
                  value={form.password} 
                  onChange={handleChange} 
                  required 
                  minLength="6"
                  className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100/50 bg-white/80 backdrop-blur-sm text-lg font-medium transition-all duration-300 hover:border-gray-300" 
                  placeholder="Minimal 6 karakter"
                />
              </div>
            </div>
            <motion.button 
              type="submit" 
              disabled={formLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="lg:col-span-2 w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6 rounded-2xl font-black text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed border border-blue-600/30 flex items-center justify-center gap-3"
            >
              {formLoading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Menambahkan Guru BK...
                </>
              ) : (
                <>
                  <UserPlus className="w-6 h-6" />
                  Tambah Guru BK Sekarang
                </>
              )}
            </motion.button>
          </form>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 lg:p-12 border border-white/50 shadow-2xl hover:shadow-3xl transition-all duration-500"
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-gray-900">Daftar Pengguna Sistem</h2>
                <p className="text-gray-600 mt-1">Kelola semua akun pengguna dalam sistem BK</p>
              </div>
            </div>
            <div className="text-sm text-gray-500 bg-gray-100/80 px-4 py-2 rounded-xl backdrop-blur-sm">
              Total: {users.length} pengguna
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <Loader2 className="w-20 h-20 text-blue-600 animate-spin" />
                <div className="absolute inset-0 w-20 h-20 border-4 border-blue-100/30 rounded-full animate-pulse"></div>
              </div>
              <p className="mt-6 text-xl text-gray-600 font-medium">Memuat data pengguna...</p>
              <p className="mt-2 text-sm text-gray-500">Mohon tunggu beberapa saat</p>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-20">
              <Users className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <p className="text-2xl font-semibold text-gray-500 mb-2">Belum ada pengguna terdaftar</p>
              <p className="text-gray-400">Mulai dengan menambahkan guru BK pertama</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-gray-200/50 bg-white/50 backdrop-blur-sm">
              <div className="overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600">
                    <tr>
                      <th className="px-8 py-6 text-left font-black text-white rounded-tl-3xl">No</th>
                      <th className="px-8 py-6 text-left font-black text-white">Nama</th>
                      <th className="px-8 py-6 text-left font-black text-white">Email</th>
                      <th className="px-8 py-6 text-left font-black text-white">Role</th>
                      <th className="px-8 py-6 text-left font-black text-white">NIP/Kelas</th>
                      <th className="px-8 py-6 text-center font-black text-white rounded-tr-3xl">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <motion.tr 
                        key={u.id} 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-gray-100/50 hover:bg-white/80 transition-all duration-300"
                      >
                        <td className="px-8 py-6 font-bold text-gray-800 bg-gradient-to-r from-blue-50 to-cyan-50/50">{i + 1}</td>
                        <td className="px-8 py-6 font-black text-gray-900">{u.name}</td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-blue-600" />
                            <span className="font-medium text-blue-700 truncate max-w-[200px]">{u.email}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-wide shadow-md ${
                            u.role === "admin" 
                              ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" 
                              : u.role === "guru" 
                              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                              : "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
                          }`}>
                            {u.role === "admin" && <Shield className="w-4 h-4" />}
                            {u.role === "guru" && <GraduationCap className="w-4 h-4" />}
                            {u.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-8 py-6 font-semibold text-gray-700">{u.nip || u.kelas || "-"}</td>
                        <td className="px-8 py-6 text-center">
                          {u.id === currentUserId ? (
                            <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-2xl font-bold text-sm shadow-lg">
                              <User className="w-4 h-4" />
                              Diri Sendiri
                            </span>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleDelete(u.id)}
                              disabled={deletingId === u.id}
                              className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white font-black py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed border border-rose-600/30 overflow-hidden"
                            >
                              {deletingId === u.id ? (
                                <>
                                  <Loader2 className="w-5 h-5 animate-spin" />
                                  Menghapus...
                                </>
                              ) : (
                                <>
                                  <Trash2 className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
                                  HAPUS USER
                                </>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </motion.button>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.section>
      </div>

      <motion.footer
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-24 bg-gray-50 border-t border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center md:items-start"
            >
              <div className="relative w-24 h-24 mb-4">
                <Image src="/logo-tb.png" alt="SMK Taruna Bhakti" fill className="object-contain" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center md:text-left">SMK Taruna Bhakti</h3>
              <p className="text-sm text-gray-600 mt-1 text-center md:text-left">Depok, Jawa Barat</p>
            </motion.div>

            <div>
              <h4 className="text-lg font-semibold text-cyan-600 mb-4">Tentang Sekolah</h4>
              <ul className="space-y-3 text-gray-600">
                <li><Link href="/visi-misi" className="hover:text-cyan-600 transition">Visi & Misi</Link></li>
                <li><Link href="/sejarah" className="hover:text-cyan-600 transition">Sejarah</Link></li>
                <li><Link href="/gallery" className="hover:text-cyan-600 transition">Gallery</Link></li>
                <li><Link href="/kontak" className="hover:text-cyan-600 transition">Kontak</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-cyan-600 mb-4">Tentang Konseling</h4>
              <ul className="space-y-3 text-gray-600">
                <li><Link href="/pedoman" className="hover:text-cyan-600 transition">Pedoman</Link></li>
                <li><Link href="/konselor" className="hover:text-cyan-600 transition">Konselor</Link></li>
                <li><Link href="/study-kasus" className="hover:text-cyan-600 transition">Study Kasus</Link></li>
                <li><Link href="/blog" className="hover:text-cyan-600 transition">Blog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-cyan-600 mb-4">Hubungi Kami</h4>
              <div className="space-y-5 text-gray-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm leading-relaxed">
                    Jalan Raya Pekapuran, RT 02 / RW 07,<br />
                    Kelurahan Curug, Kecamatan Cimanggis,<br />
                    Kota Depok, Jawa Barat
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-600" />
                  <a href="tel:0218744810" className="text-sm hover:text-cyan-600 transition">Telp. (021) 8744810</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-600" />
                  <a href="mailto:taruna@smktarunabhakti.net" className="text-sm hover:text-cyan-600 transition">
                    taruna@smktarunabhakti.net
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-cyan-600" />
                  <a href="https://www.instagram.com/starbhak.official" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-cyan-600 transition">
                    @starbhak.official
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-300 text-center text-sm text-gray-500">
            <p>Copyright © 2025 SMK Taruna Bhakti - By.Chikjliaf</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}