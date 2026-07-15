import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const display = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://properties-fuengirola.es'),
  icons: {
    icon: '/Gemini_Generated_Image_mbm8bembm8bembm8-12f84b82-6fa8-4ef8-8ebb-5bc55fac3578-removebg-preview-removebg-preview.png',
    shortcut: '/Gemini_Generated_Image_mbm8bembm8bembm8-12f84b82-6fa8-4ef8-8ebb-5bc55fac3578-removebg-preview-removebg-preview.png',
    apple: '/Gemini_Generated_Image_mbm8bembm8bembm8-12f84b82-6fa8-4ef8-8ebb-5bc55fac3578-removebg-preview-removebg-preview.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
