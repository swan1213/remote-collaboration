import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://habi-labs.com'),
  alternates: { canonical: '/' },
  title: 'Habi Labs',
  description:
    'Habi Labs is an AI-first software studio in San Francisco. Join our AI Internship — no programming experience required. Learn to build real software with AI.',
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'Habi Labs — AI is your opportunity to get hired',
    description: "AI won't take your job — it can help you get one. AI Internship · No experience required · San Francisco + Remote US",
    type: 'website',
    url: 'https://habi-labs.com',
    siteName: 'Habi Labs',
  },
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" />
      </head>
      <body>
        {children}
        <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
