"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircleHeart, ShieldCheck, Clock, Signal, MessageCircle, BookOpen, Rocket, Star, Heart, Trophy, Menu, MapPin, Mail, Phone, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition">
          <div className="relative w-14 h-14">
            <Image src="/logo-tb.png" alt="SMK Taruna Bhakti" fill className="object-contain" />
          </div>
          <span className="text-xl font-bold text-gray-900">SMK Taruna Bhakti</span>
        </Link>

        <nav className="hidden md:block">
          <Link href="/" className="text-lg font-semibold text-blue-600 hover:text-blue-800 transition">
            Landing Page
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition hover:scale-105">
            Login
          </Link>
          <Link href="/register" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition hover:scale-105">
            Daftar
          </Link>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-700">
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white border-t border-gray-100"
        >
          <div className="px-6 py-6 space-y-6 text-center">
            <Link href="/" className="block text-lg font-semibold text-blue-600" onClick={() => setMobileOpen(false)}>
              Landing Page
            </Link>
            <div className="flex flex-col gap-4">
              <Link href="/login" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-full font-semibold" onClick={() => setMobileOpen(false)}>
                Login
              </Link>
              <Link href="/register" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-full font-semibold" onClick={() => setMobileOpen(false)}>
                Daftar
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-24">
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
          <p>Copyright © 2025 SMK Taruna Bhakti - by.Chikjliaf</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-24">
        <section className="px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center py-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-5 py-2.5 rounded-full text-sm font-medium"
              >
                <MessageCircleHeart className="w-5 h-5" />
                Platform Bimbingan Digital Terpercaya
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight"
              >
                Setiap langkah siswa adalah<br />
                <span className="text-blue-600">Cerita penting</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-gray-600 leading-relaxed max-w-xl"
              >
                BK SMK Taruna Bhakti hadir untuk menemani perjalanan mereka memberi ruang aman, bimbingan tepat,
                dan dukungan yang mereka butuhkan untuk tumbuh menjadi pribadi yang kuat, mandiri, dan percaya diri.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex gap-4 pt-6"
              >
                <Link href="/login" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition shadow-xl text-lg">
                  Mulai Sekarang
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img src="/tb.jpg" alt="SMK Taruna Bhakti" className="w-full h-[500px] object-cover" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-10 -right-4 md:right-10 bg-white rounded-2xl shadow-2xl p-5 max-w-xs"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <MessageCircleHeart className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Sesi Konseling</p>
                    <p className="text-sm text-blue-600 font-medium">Aktif Sekarang</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-12 shadow-2xl text-white overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                <div className="group">
                  <h3 className="text-6xl font-black">
                    <AnimatedCounter end={10000} suffix="+" />
                  </h3>
                  <p className="text-lg mt-4 opacity-90">Siswa Terdaftar</p>
                </div>
                <div className="group">
                  <h3 className="text-6xl font-black text-yellow-300">
                    <AnimatedCounter end={500} suffix="+" />
                  </h3>
                  <p className="text-lg mt-4 opacity-90">Guru & Konselor</p>
                </div>
                <div className="group">
                  <h3 className="text-6xl font-black text-emerald-300">
                    <AnimatedCounter end={98} suffix="%" />
                  </h3>
                  <p className="text-lg mt-4 opacity-90">Tingkat Kepuasan</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-24 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
            {[
              { Icon: ShieldCheck, title: "Bimbingan Personal", desc: "Pendekatan satu-per-satu yang adaptif & dirancang mengikuti kebutuhan unik setiap siswa." },
              { Icon: Clock, title: "Akses 24/7", desc: "Tersedia kapan saja untuk mendukung dalam setiap momen yang membutuhkan bimbingan." },
              { Icon: ShieldCheck, title: "Keamanan Terjamin", desc: "Data siswa diamankan dengan standar enkripsi tingkat enterprise." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ y: -12 }}
                className="group bg-white/90 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-18 h-18 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition">
                  <item.Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-5">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
            {[
              { Icon: Signal, title: "Analitik Kemajuan", desc: "Pelacakan perkembangan dengan visualisasi data modern dan mudah dipahami." },
              { Icon: MessageCircle, title: "Komunikasi Mudah", desc: "Sistem pesan terintegrasi untuk komunikasi cepat dan personal." },
              { Icon: BookOpen, title: "Sumber Daya Lengkap", desc: "Materi digital, tes psikologi, dan tools pengembangan diri tersedia lengkap." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ y: -12 }}
                className="group bg-gradient-to-br from-blue-50/80 to-cyan-50/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-white/60 hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-18 h-18 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition">
                  <item.Icon className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-5">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-24 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full text-pink-600 text-sm font-medium shadow-md">
                <Heart className="w-5 h-5 fill-pink-600" />
                Testimoni Pengguna
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">Cerita Sukses Komunitas Kami</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                { name: "Azzura Kamilya Sakhi", jurusan: "Siswa RPL", img: "/testimoni/azzura.jpg", text: "“BK SMK Taruna Bhakti membantu saya mengatasi kecemasan ujian dan menemukan passion di RPL. Konselor sangat pengertian dan memberikan strategi yang praktis.”" },
                { name: "Alin Marlianti", jurusan: "Siswa Broadcasting", img: "/testimoni/alin.jpg", text: "“Platform ini sangat membantu saya dalam perencanaan karir. Tes minat bakat dan bimbingan dari konselor membuat saya semakin yakin memilih jurusan broadcasting.”" },
                { name: "Lauzah Nurul Asyiqin", jurusan: "Siswa Broadcasting", img: "/testimoni/lauzah.jpg", text: "“Awalnya saya ragu, tapi setelah ikut konseling rutin di BK digital ini, saya jadi lebih percaya diri presentasi dan aktif di kelas. Terima kasih Bu Konselor!”" },
              ].map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.7 }}
                  whileHover={{ y: -16 }}
                  className="group bg-white rounded-3xl p-10 shadow-2xl border border-gray-100 hover:shadow-3xl transition-all duration-500 overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition"></div>
                  <div className="relative">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic text-lg leading-relaxed mb-8">{t.text}</p>
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <img src={t.img} alt={t.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-2xl" />
                        <div className="absolute inset-0 rounded-full ring-4 ring-blue-400/30 group-hover:ring-blue-500/70 transition"></div>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-lg">{t.name}</p>
                        <p className="text-sm text-gray-600">{t.jurusan} • SMK Taruna Bhakti</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-gradient-to-br from-blue-700 to-teal-600 text-white relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-5 py-2 rounded-full text-sm">Mulai Hari Ini</span>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">Yuk Perkuat Langkah Anda Menuju Kesuksesan</h2>
              <div className="w-24 h-1 bg-white/50 rounded-full"></div>
              <p className="text-xl text-white/90 leading-relaxed max-w-lg">
                Dengan bimbingan berbasis teknologi dan pendekatan personal, ratusan siswa telah menemukan perubahan positif dalam perkembangan akademik dan emosional mereka.
              </p>
            </div>
            <div className="relative">
              <img src="https://smktarunabhakti.sch.id/wp-content/uploads/2023/05/TOEIC-1.jpg" alt="Siswa SMK Taruna Bhakti" className="rounded-3xl shadow-2xl w-full h-full object-cover" />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-8 right-8 bg-white text-green-600 rounded-3xl px-8 py-6 shadow-2xl flex items-center gap-4"
              >
                <Trophy className="w-12 h-12" />
                <div>
                  <p className="font-bold text-xl">Prestasi Meningkat</p>
                  <p className="text-lg">+40% Nilai Siswa</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
        <section className="py-24 px-6 bg-blue-50">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl"
            >
              <Rocket className="w-14 h-14 text-white" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Siap Memulai Perjalanan Bimbingan?</h2>
            <p className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
              Bergabunglah sekarang dan rasakan perubahan nyata dalam perjalanan akademik dan personalmu.
            </p>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/register" className="bg-blue-600 text-white px-14 py-6 rounded-2xl font-bold text-xl hover:bg-blue-700 transition shadow-2xl inline-flex items-center gap-4">
                Daftar Gratis <ArrowRight className="w-7 h-7" />
              </Link>
            </motion.div>
          </motion.div>
        </section>

        <Footer />
      </main>
    </>
  );
}