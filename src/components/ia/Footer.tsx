import { L, useContent } from "./lang";

/**
 * Le pied de page, fond encre : le nom centré (le seul élément centré du
 * site), puis quatre colonnes (coordonnées, secteurs réglementés, sécurité
 * et analyses, informations légales) et la ligne de fin.
 */
export function Footer() {
  const { site, ui } = useContent();
  const { SITE, FOOTER } = site;
  return (
    <footer className="lx-footer">
      <div className="lx-container">
        <L to={ui.paths.home} className="lx-footer-logo" aria-label={ui.brandHome}>
          {FOOTER.brand}
        </L>
        <div className="lx-footer-cols">
          <div>
            <p className="lx-label" id="ft-contact">
              {FOOTER.contactTitle}
            </p>
            <address className="lx-footer-address" aria-labelledby="ft-contact">
              {SITE.name}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}
              <br />
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </address>
          </div>
          {FOOTER.columns.map((col, i) => (
            <div key={col.title}>
              <p className="lx-label" id={`ft-col-${i}`}>
                {col.title}
              </p>
              <ul className="lx-footer-links" aria-labelledby={`ft-col-${i}`}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <L to={link.to} hash={"hash" in link ? link.hash : undefined}>
                      {link.label}
                    </L>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="lx-footer-base">
          {FOOTER.baseline}
          <br />
          {FOOTER.sister.lead} <a href={FOOTER.sister.href}>{FOOTER.sister.label}</a>
        </p>
      </div>
    </footer>
  );
}
