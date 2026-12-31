'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo, Mark } from '@/components/Logo';
import { site } from '@/content/en/site';

/** Fixed navigation. It steps out of the way on the way down and returns on the way up. */
export function Nav() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      // Inside the home tour the bar stays: the scroll there is the tour, not a page.
      const inTour = Boolean(document.querySelector('.tour-live')) && pathname === '/' && y < window.innerHeight * 10.5;
      setHidden(!inTour && y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <header className="nav" data-solid={solid} data-hidden={hidden}>
      <Link href="/" aria-label="RenderTree, home">
        <Logo mark="amber" word="paper" className="nav-logo" />
        <Mark tone="amber" className="nav-mark" />
      </Link>
      <nav aria-label="Main">
        <ul className="nav-links label">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
