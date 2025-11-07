import Image from 'next/image';
import { getAllCourses } from '../lib/courses';

export default async function Home() {
  const courses = await getAllCourses();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl relative overflow-hidden">
              <Image src="/uploads/logo.png" alt="DELC DOMPU" fill style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <h1 className="text-lg font-semibold">DELC DOMPU</h1>
              <p className="text-xs text-slate-500">Kursus Bahasa Inggris Profesional</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#" className="hover:text-sky-600">Beranda</a>
            <a href="/courses" className="hover:text-sky-600">Kursus</a>
            <a href="#instructors" className="hover:text-sky-600">Instruktur</a>
            <a href="#pricing" className="hover:text-sky-600">Harga</a>
            <a href="/contact" className="px-4 py-2 rounded-md bg-sky-600 text-white">Daftar</a>
          </nav>
        </div>
      </header>

      <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Kuasai Bahasa Inggris dengan Cepat</h2>
          <p className="mt-4 text-lg text-slate-600">Program intensif, pengajar berpengalaman, materi terstruktur, dan support belajar 24/7.</p>

          <div className="mt-6 flex gap-4">
            <a href="/courses" className="px-6 py-3 rounded-md bg-sky-600 text-white font-medium">Lihat Kursus</a>
            <a href="/contact" className="px-6 py-3 rounded-md border border-slate-200 font-medium">Hubungi Kami</a>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="rounded-lg overflow-hidden">
            <img src="/uploads/hero.jpg" alt="class" className="w-full h-64 object-cover" />
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Penawaran Terbatas</h3>
            <p className="text-sm text-slate-500">Daftar sekarang dan dapatkan diskon 15% untuk batch berikutnya.</p>
            <div className="mt-4 flex gap-3">
              <a className="px-4 py-2 rounded-md bg-emerald-500 text-white">Daftar Sekarang</a>
              <a className="px-4 py-2 rounded-md border">Pelajari Lebih Lanjut</a>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Kursus Kami</h3>
            <p className="text-slate-600">Pilih kursus yang sesuai dengan tingkat dan tujuan Anda.</p>
          </div>
          <div className="text-sm text-slate-500">Terupdate dari CMS</div>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <article key={c.slug} className="bg-white rounded-2xl shadow p-5 flex flex-col">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{c.title}</h4>
                <span className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-600">{c.level}</span>
              </div>
              <p className="text-sm text-slate-600 mt-3 flex-1">{c.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm">{c.length}</div>
                <div className="text-lg font-semibold">{c.price}</div>
              </div>
              <div className="mt-4 flex gap-2">
                <a href={`/courses/${c.slug}`} className="flex-1 px-4 py-2 rounded-md border">Detail</a>
                <a href="/contact" className="flex-1 px-4 py-2 rounded-md bg-sky-600 text-white">Daftar</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="bg-slate-900 text-white mt-12">
        <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold text-lg">DELC DOMPU</h4>
            <p className="text-sm text-slate-300 mt-2">Alamat kantor, jam operasional, dan kontak.</p>
          </div>

          <div>
            <h5 className="font-semibold">Form Kontak</h5>
            <form className="mt-4 space-y-3">
              <input className="w-full rounded-md p-2 text-slate-800" placeholder="Nama" />
              <input className="w-full rounded-md p-2 text-slate-800" placeholder="Email / WhatsApp" />
              <textarea className="w-full rounded-md p-2 text-slate-800" placeholder="Pesan" rows={3} />
              <button className="px-4 py-2 rounded-md bg-sky-600 text-white">Kirim</button>
            </form>
          </div>

          <div>
            <h5 className="font-semibold">Ikuti Kami</h5>
            <p className="text-sm text-slate-300 mt-2">Link ke Instagram / YouTube / Telegram</p>
          </div>
        </div>

        <div className="border-t border-slate-800/50 py-4 text-center text-sm text-slate-400">© DELC DOMPU — All rights reserved</div>
      </footer>
    </main>
  );
}
