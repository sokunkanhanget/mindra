const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "All stories", href: "#explore" },
      { label: "Categories", href: "#categories" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Guidelines", href: "#guidelines" },
      { label: "Report content", href: "#report-content" },
      { label: "Privacy", href: "#privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <a className="site-footer__logo" href="#home">
            Mindra
          </a>
          <p>Your story, without your name.</p>
          <small className="site-footer__copyright">
            © 2027 Mindra. Be kind to one another.
          </small>
        </div>

        {linkGroups.map(({ title, links }) => (
          <nav
            className="site-footer__group"
            aria-label={`${title} links`}
            key={title}
          >
            <h2>{title}</h2>
            <ul>
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
