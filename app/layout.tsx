import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { home } from '@/content/en/home';
import './globals.css';

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
};

export const viewport: Viewport = {
  themeColor: '#0B0B0C',
};

// Runs before first paint. Marks the page for motion unless the visitor asked for less of it,
// and takes the mark away again if the motion layer has not started within four seconds.
const MOTION_GATE = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_GATE }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
