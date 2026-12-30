import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { alternates } from "@/content/ia/lang";
import { Marque } from "./ds";
import { followScroll } from "./effects";
import { L, useContent } from "./lang";

/**
 * L'en-tête fixe : transparent sur l'aube en haut de page, sur fond de
 * nuit ensuite. Le nom à gauche, les liens au centre, la langue et
 * le bouton principal à droite. Sous 1024px, les liens passent dans un menu
 * plein écran ; dès 600px le bouton principal reste à côté du menu.
 */
export function Header() {
  const { site, ui, lang } = useContent();
  const { NAV } = site;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const otherLang = lang === "fr" ? "en" : "fr";
  const switchTo = alternates(pathname)[otherLang] ?? (lang === "fr" ? "/en" : "/");
  const booking = site.bookingHref();

  function closeMenu(focusToggle: boolean) {
    restoreFocus.current = focusToggle;
    setOpen(false);
  }

  useEffect(() => followScroll(() => setTop(window.scrollY < 16)), []);

  useEffect(() => {
    if (!open) {
      if (restoreFocus.current) toggleRef.current?.focus();
      restoreFocus.current = false;
      return;
    }
    const root = document.documentElement;
    root.classList.add("lx-menu-open");
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        restoreFocus.current = true;
        setOpen(false);
        return;
      }
      // Le focus reste dans le menu tant qu'il est ouvert.
      if (event.key !== "Tab" || !menuRef.current) return;
      const items = menuRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    // Tablette tournée ou fenêtre élargie : les liens passent dans l'en-tête, le menu se referme.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.classList.remove("lx-menu-open");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const links = NAV.links.map((link) => (
    <li key={link.label}>
      <L
        to={link.to}
        hash={"hash" in link ? link.hash : undefined}
        onClick={() => closeMenu(false)}
      >
        {link.label}
      </L>
    </li>
  ));

  return (
    <header className={`lx-header${top ? " is-haut" : ""}`}>
      <div className="lx-container lx-header-in">
        <L to={ui.paths.home} className="lx-brand" aria-label={ui.brandHome}>
          <Marque name={NAV.brand} />
        </L>
        <nav className="lx-nav" aria-label={ui.mainNav}>
          <ul>{links}</ul>
        </nav>
        <div className="lx-header-end">
          <L
            to={switchTo}
            className="lx-lang"
            hrefLang={otherLang}
            lang={otherLang}
            title={ui.switchTitle}
            aria-label={`${ui.switchShort}, ${ui.switchLabel}`}
          >
            {ui.switchShort}
          </L>
          <a className="lx-btn lx-header-cta" href={booking}>
            {NAV.cta.label}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="lx-menu-toggle"
            aria-expanded={open}
            aria-controls="lx-menu"
            onClick={() => setOpen(true)}
          >
            {NAV.menuLabel}
          </button>
        </div>
      </div>

      <div
        id="lx-menu"
        ref={menuRef}
        className="lx-menu"
        role="dialog"
        aria-modal="true"
        aria-label={ui.mainNav}
        hidden={!open}
      >
        <div className="lx-container lx-menu-top">
          <span className="lx-brand">
            <Marque name={NAV.brand} />
          </span>
          <button
            ref={closeRef}
            type="button"
            className="lx-menu-toggle is-close"
            onClick={() => closeMenu(true)}
          >
            {NAV.closeLabel}
          </button>
        </div>
        <nav className="lx-container lx-menu-nav" aria-label={ui.mainNav}>
          <ul>{links}</ul>
          <L
            to={switchTo}
            className="lx-menu-lang"
            hrefLang={otherLang}
            lang={otherLang}
            onClick={() => closeMenu(false)}
          >
            {ui.switchLabel}
          </L>
          <a className="lx-btn is-light" href={booking}>
            {NAV.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
