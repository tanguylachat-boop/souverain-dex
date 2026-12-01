import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { alternate } from "@/content/ia/lang";
import { L, useContent } from "./lang";

/**
 * L'en-tête fixe, fond papier, filet en bas, 72px. Le nom à gauche, les
 * liens au centre, la langue et le bouton principal à droite. Sous 1024px,
 * les liens passent dans un menu plein écran sur fond encre ; dès 600px le
 * bouton principal reste à côté du bouton de menu.
 */
export function Header() {
  const { site, ui, lang } = useContent();
  const { NAV } = site;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const switchTo = alternate(pathname) ?? (lang === "fr" ? "/en" : "/");
  const otherLang = lang === "fr" ? "en" : "fr";
  const booking = site.bookingHref();

  function closeMenu(focusToggle: boolean) {
    restoreFocus.current = focusToggle;
    setOpen(false);
  }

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
    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("lx-menu-open");
      window.removeEventListener("keydown", onKey);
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
    <header className="lx-header">
      <div className="lx-container lx-header-in">
        <L to={ui.paths.home} className="lx-brand" aria-label={ui.brandHome}>
          {NAV.brand}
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
            aria-label={ui.switchLabel}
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
          <span className="lx-brand">{NAV.brand}</span>
          <button
            ref={closeRef}
            type="button"
            className="lx-menu-toggle"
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
