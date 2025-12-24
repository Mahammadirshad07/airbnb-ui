import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // Or your geist font
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Airbnb Clone - Holiday Rentals',
  description: 'Find the perfect place to stay at an amazing price.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {/* Add padding-top to avoid content hiding behind fixed navbar */}
        <div className="pt-24 pb-20"> 
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
