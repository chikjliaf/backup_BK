"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Register() {
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirm: "", nis: "", kelas: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const kelasOptions = [
    "X RPL 1", "X RPL 2", "X TKJ 1", "X TKJ 2",
    "XI RPL 1", "XI RPL 2", "XI TKJ 1", "XI TKJ 2",
    "XII RPL 1", "XII RPL 2", "XII TKJ 1", "XII TKJ 2"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (form.password !== form.confirm) {
      setError("Password tidak cocok");
      setLoading(false);
      return;
    }

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email.toLowerCase(),
        password: form.password,
        nis: form.nis,
        kelas: form.kelas
      })
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Terjadi kesalahan");
    } else {
      router.push("/login?registered=true");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Daftar Siswa</h1>
          <p className="text-gray-600 mt-2">BK Digital SMK Taruna Bhakti</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input 
            type="text" 
            placeholder="Nama Lengkap" 
            required 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none" 
          />
          
          <input 
            type="email" 
            placeholder="Email" 
            required 
            value={form.email} 
            onChange={e => setForm({...form, email: e.target.value})}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none" 
          />
          
          <input 
            type="text" 
            placeholder="NIS" 
            required 
            value={form.nis} 
            onChange={e => setForm({...form, nis: e.target.value})}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none" 
          />
          
          <select 
            required 
            value={form.kelas} 
            onChange={e => setForm({...form, kelas: e.target.value})}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none appearance-none bg-white"
          >
            <option value="">Pilih Kelas</option>
            {kelasOptions.map((kelas) => (
              <option key={kelas} value={kelas}>
                {kelas}
              </option>
            ))}
          </select>

          <input 
            type="password" 
            placeholder="Password" 
            required 
            value={form.password} 
            onChange={e => setForm({...form, password: e.target.value})}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none" 
          />
          
          <input 
            type="password" 
            placeholder="Konfirmasi Password" 
            required 
            value={form.confirm} 
            onChange={e => setForm({...form, confirm: e.target.value})}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none" 
          />

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition disabled:opacity-70"
          >
            {loading ? "Mendaftar..." : "Daftar Sekarang"}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-8">
          Sudah punya akun? <Link href="/login" className="text-blue-600 font-bold hover:underline">Login di sini</Link>
        </p>
      </div>
    </div>
  );
}