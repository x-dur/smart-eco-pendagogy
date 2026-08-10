import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="max-w-lg rounded-[32px] border border-white/60 bg-white/70 p-8 text-center shadow-soft backdrop-blur-sm">
        <p className="mb-3 inline-flex rounded-full bg-eco-grass px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-eco-darkgreen">
          Smart Eco-Pedagogy
        </p>
        <h1 className="font-heading text-4xl text-eco-darkgreen">Selamat datang!</h1>
        <p className="mt-4 text-base text-eco-brown">
          Platform pembelajaran lingkungan untuk SDN Mojorejo 02 Kota Batu.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/login" className="rounded-full bg-eco-darkgreen px-5 py-3 font-bold text-white transition hover:opacity-90">
            Masuk
          </Link>
          <Link href="/siswa/beranda" className="rounded-full border border-eco-darkgreen px-5 py-3 font-bold text-eco-darkgreen transition hover:bg-eco-grass">
            Demo Siswa
          </Link>
        </div>
      </div>
    </main>
  );
}
