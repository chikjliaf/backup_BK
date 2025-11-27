"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Camera, Save, ArrowLeft, LogOut, User, Quote } from "lucide-react";

export default function GuruProfile() {
  const router = useRouter();

  const [user, setUser] = useState<any>({ id: null, name: "" });
  const [motivasi, setMotivasi] = useState("");
  const [fotoPreview, setFotoPreview] = useState("https://via.placeholder.com/192/0891b2/ffffff?text=Guru+BK");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) {
      window.location.href = "/login";
      return;
    }
    const parsed = JSON.parse(u);
    setUser(parsed);
    if (parsed.id) loadProfil(parsed.id);
  }, []);

  const loadProfil = async (userId: number) => {
    try {
      const res = await fetch(`/api/guru/profil?user_id=${userId}`);
      if (!res.ok) return;
      const data = await res.json();
      setMotivasi(data.motivasi || "");
      if (data.foto_profil) {
        setFotoPreview(`/uploads/profiles/${data.foto_profil}`);
      }
    } catch (err) {
      console.log("Belum ada profil");
    }
  };

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFotoPreview(URL.createObjectURL(file));
    }
  };

  const simpanProfil = async () => {
    if (!user.id) return alert("Login dulu!");
    setIsSaving(true);

    const formData = new FormData();
    if (selectedFile) formData.append("foto", selectedFile);
    formData.append("motivasi", motivasi);

    const res = await fetch("/api/guru/profil", {
      method: "POST",
      headers: { "x-user-id": user.id.toString() },
      body: formData,
    });

    if (res.ok) {
      alert("Profil berhasil disimpan!");
      loadProfil(user.id);
      setSelectedFile(null);
    } else {
      alert("Gagal menyimpan");
    }
    setIsSaving(false);
  };

  const handleLogout = () => {
    if (confirm("Yakin ingin keluar?")) {
      localStorage.removeItem("user");
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard/guru" 
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-200 hover:bg-gray-50 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-700">Kembali</span>
            </Link>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
              Profil Saya
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-medium shadow-lg hover:shadow-xl hover:from-red-600 hover:to-red-700 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="text-center">
                <div className="relative inline-block">
                  <div className="w-52 h-52 rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 border-4 border-white shadow-2xl mx-auto">
                    {fotoPreview.startsWith("/uploads") ? (
                      <Image 
                        src={fotoPreview} 
                        alt="Foto Profil" 
                        width={208} 
                        height={208} 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <img 
                        src={fotoPreview} 
                        alt="Foto Profil" 
                        className="w-full h-full object-cover" 
                      />
                    )}
                  </div>
                  <label className="absolute -bottom-4 -right-4 bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-full shadow-xl hover:shadow-2xl cursor-pointer transition-all hover:scale-110">
                    <Camera className="w-6 h-6 text-white" />
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFotoChange} 
                      className="hidden" 
                    />
                  </label>
                </div>
                {selectedFile && (
                  <p className="mt-4 px-4 py-2 bg-green-100 text-green-800 rounded-2xl font-medium text-sm">
                    ✅ Foto siap diupload
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">Status</p>
                      <p className="text-lg font-bold text-blue-700">Guru BK</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-200">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-emerald-100 rounded-xl">
                      <User className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">ID Guru</p>
                      <p className="text-lg font-bold text-emerald-700">#{user.id || '...'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <label className="flex items-center gap-3 text-lg font-semibold text-gray-800 mb-4">
                  <User className="w-5 h-5 text-cyan-600" />
                  Nama Lengkap
                </label>
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200">
                  <p className="text-2xl font-bold text-gray-900">
                    {user.name || 'Loading...'}
                  </p>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-3 text-lg font-semibold text-gray-800 mb-4">
                  <Quote className="w-5 h-5 text-indigo-600" />
                  Kata Motivasi
                </label>
                <div className="relative">
                  <textarea
                    value={motivasi}
                    onChange={(e) => setMotivasi(e.target.value)}
                    rows={5}
                    maxLength={500}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100/50 resize-none transition-all"
                    placeholder="Tulis pesan motivasi untuk siswa..."
                  />
                  <div className="absolute top-4 right-5 text-sm text-gray-500">
                    {motivasi.length}/500
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 mt-12 pt-8 border-t border-gray-200">
            <Link
              href="/dashboard/guru"
              className="flex-1 flex items-center justify-center px-8 py-3 bg-white border-2 border-gray-300 rounded-2xl font-medium text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Link>
            <button
              onClick={simpanProfil}
              disabled={isSaving}
              className="flex-1 flex items-center justify-center px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:from-cyan-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Menyimpan...
                </div>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Profil
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}