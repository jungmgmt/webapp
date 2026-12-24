const links = [
  { href: "#loop", label: "Loop" },
  { href: "#system", label: "System" },
  { href: "#stack", label: "Stack" },
  { href: "#costs", label: "Costs" },
  { href: "#scope", label: "Scope" },
  { href: "#status", label: "Status" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <a className="brand" href="#top">
          Lux Pro
          <span>Internal brief</span>
        </a>
        <nav className="nav" aria-label="Brief sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="pill">
          <span className="pill-dot" aria-hidden="true" />
          Decatur closed beta
        </div>
      </div>
    </header>
  );
}
