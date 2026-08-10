import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Smart Eco-Pedagogy',
  description: 'Platform edukasi lingkungan untuk SDN Mojorejo 02 Kota Batu',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
