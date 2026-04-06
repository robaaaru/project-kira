import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  weight: ['400', '600', '700', '900'],
});

export const metadata: Metadata = {
  title: 'Softer Days',
  description: 'A mobile-first mental health companion web app.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="antialiased bg-[#FDFAF6] text-[#4a4a4a] min-h-screen font-sans">
        <main className="max-w-[360px] mx-auto w-full min-h-screen relative overflow-x-hidden p-6 sm:shadow-sm sm:bg-white/40 backdrop-blur-md pb-12 transition-all">
          {children}
        </main>
      </body>
    </html>
  );
}