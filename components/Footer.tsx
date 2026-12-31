import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { site } from '@/content/en/site';

export function Footer({ call = true }: { call?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      {call && (
        <div className="footer-cta">
          <p className="label dim" data-reveal="rise">
            {site.cta.label}
          </p>
          <h2 className="display" data-reveal="lines">
            {site.cta.lines.map((line) => (
              <span key={line} className="mask">
                <span data-text={line}>{line}</span>
              </span>
            ))}
          </h2>
          <Link className="button" href={site.cta.button.href} data-reveal="rise">
            {site.cta.button.label}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      )}
      <div className="footer-grid" style={call ? undefined : { marginBlockStart: 0 }}>
        <div>
          <Logo mark="amber" word="paper" className="footer-logo" />
          <p className="dim">{site.description}</p>
        </div>
        <div>
          <h3 className="label">Site</h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="label">Call</h3>
          <ul>
            {site.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href}>{phone.display}</a>
                <span className="dim"> {phone.place}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-base label">
        <p>{site.descriptor}</p>
        <p>&copy; {year} RenderTree</p>
      </div>
    </footer>
  );
}
