import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Nav } from '@/components/Nav';
import { Scroll } from '@/components/Scroll';
import { site } from '@/content/en/site';
import './globals.css';

export const metadata: Metadata = {
  title: { default: `${site.name}. ${site.descriptor}`, template: `%s. ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: '#0B0B0C',
};

// Runs before first paint. Marks the page for motion unless the visitor asked for less of it,
// and takes the marks away again if the motion layer has not started within four seconds.
const MOTION_GATE = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');if(location.pathname==='/'){d.classList.add('tour-live')}try{if(sessionStorage.getItem('rt-boot'))d.classList.add('booted')}catch(e){}setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion');if(!d.classList.contains('tour-ready'))d.classList.remove('tour-live')},4500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_GATE }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Scroll />
        <Nav />
        {children}
      </body>
    </html>
  );
}
