export default function MisiDetailPage({ params }: { params: { id: string } }) {
  return (
    <section className="space-y-4">
      <header className="rounded-3xl bg-white/80 p-6 shadow-soft">
        <h1 className="font-heading text-4xl text-eco-darkgreen">Detail Misi</h1>
        <p className="mt-2 text-eco-brown">ID Misi: {params.id}</p>
      </header>
    </section>
  );
}
