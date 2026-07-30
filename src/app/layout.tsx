import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import './globals.css';
import Navbar from './components/navbar';
import Footer from './components/footer';

const inter = Inter({subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'MyPortofolio-Portofolio Dinamis',
  description: 'Website portofolio dinamis yang menampilkan proyek-proyek dan pengalaman saya dalam pengembangan web.',
}

export default function rootLayout({children,}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-gray-950 text-gray-100 font-[family:var(--font-inter)antialiased]">
        <Navbar/>
        <main className="flex-1 pt-16"> {children} </main>
        <Footer/>
      </body>
    </html>
  )
}