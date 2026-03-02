import type { Metadata } from 'next';
import { CartProvider } from '@/lib/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sanjivani Clinic — Trusted Medical Pharmacy',
  description: 'Sanjivani Clinic is India\'s trusted online medical pharmacy for genuine medicines, health devices, supplements, skincare, and kids care — delivered fast and safe.',
  keywords: ['online pharmacy india', 'buy medicines online', 'health devices', 'genuine medicines', 'medical e-commerce'],
  openGraph: {
    title: 'Sanjivani Clinic — Trusted Medical Pharmacy',
    description: 'Genuine medicines, licensed pharmacy, nationwide delivery across India.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
