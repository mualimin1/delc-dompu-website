import './globals.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DELC DOMPU — Kursus Bahasa Inggris',
  description: 'Kursus Bahasa Inggris DELC DOMPU — Program intensif, pengajar bersertifikat',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
