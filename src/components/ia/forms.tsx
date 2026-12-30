import { useState, type FormEvent, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Section } from "./ds";
import { L, useContent } from "./lang";
import type { BlocsContent } from "@/content/ia/shape";

/**
 * Les deux formulaires du site. La validation (zod) et l'appel serveur ne
 * sont chargés qu'au premier envoi : rien de tout cela ne pèse sur le
 * premier affichage de la page. Chaque page donne à ses formulaires leurs
 * textes, dans sa langue ; les messages d'erreur viennent de la coque.
 */

type Status = "idle" | "sending" | "ok" | "error";

function readForm(form: HTMLFormElement): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of new FormData(form).entries()) {
    out[key] = typeof value === "string" ? value : "";
  }
  out.consent = (form.elements.namedItem("consent") as HTMLInputElement | null)?.checked === true;
  return out;
}

function Field({
  name,
  label,
  error,
  children,
  full,
}: {
  name: string;
  label: string;
  error?: string;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`lx-field${full ? " is-full" : ""}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {children}
      {error ? (
        <span id={`f-${name}-err`} role="alert" className="lx-field-err">
          {error}
        </span>
      ) : null}
    </div>
  );
}

/** La case de consentement : la fin du texte (« politique de confidentialité. ») devient le lien. */
function Consent({ text, error, id = "consent" }: { text: string; error?: string; id?: string }) {
  const { ui } = useContent();
  const tail = `${ui.privacyLink}.`;
  const body = text.endsWith(tail) ? text.slice(0, -tail.length) : `${text} `;
  return (
    <div className="lx-field is-full">
      <label className="lx-consent">
        <input
          type="checkbox"
          name="consent"
          id={`f-${id}`}
          aria-describedby={error ? `f-${id}-err` : undefined}
        />
        <span>
          {body}
          <L to={ui.paths.politique}>{ui.privacyLink}</L>.
        </span>
      </label>
      {error ? (
        <span id={`f-${id}-err`} role="alert" className="lx-field-err">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function Honeypot({ id }: { id: string }) {
  const { ui } = useContent();
  return (
    <div className="lx-hp" aria-hidden="true">
      <label htmlFor={id}>{ui.honeypot}</label>
      <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/* --------------------------------------------------------------------------
 * Le formulaire de diagnostic des pages intérieures.
 * ------------------------------------------------------------------------ */
type FormContent = BlocsContent["FORM"];

function ContactForm({ form }: { form: FormContent }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { site, ui } = useContent();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = { ...readForm(e.currentTarget), source: pathname };
    setStatus("sending");
    try {
      const [{ diagnosticSchema, fieldErrors }, { submitDiagnostic }] = await Promise.all([
        import("@/lib/forms"),
        import("@/lib/contact"),
      ]);
      const parsed = diagnosticSchema(ui.formErrors, form.sizes).safeParse(input);
      if (!parsed.success) {
        setErrors(fieldErrors(parsed.error));
        setStatus("idle");
        return;
      }
      setErrors({});
      const result = await submitDiagnostic({ data: parsed.data });
      // Sans prestataire d'envoi configuré, rien n'est parti : on le dit, avec le téléphone et l'e-mail.
      if (!result.delivered) throw new Error("message non remis");
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "ok") {
    const href = site.bookingHref("");
    return (
      <div className="lx-form-ok" role="status">
        <p className="lx-h3">{form.success.title}</p>
        <p>{form.success.text}</p>
        {href ? (
          <a className="lx-btn" href={href}>
            {form.success.cta}
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form
      className="lx-form"
      onSubmit={onSubmit}
      noValidate
      aria-describedby={status === "error" ? "form-error" : undefined}
    >
      <div className="lx-form-grid">
        <Field name="name" label={form.fields.name} error={errors.name}>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field name="company" label={form.fields.company} error={errors.company}>
          <input
            id="f-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={!!errors.company}
          />
        </Field>
        <Field name="email" label={form.fields.email} error={errors.email}>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-invalid={!!errors.email}
          />
        </Field>
        <Field name="phone" label={form.fields.phone} error={errors.phone}>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            aria-invalid={!!errors.phone}
          />
        </Field>
        <Field name="size" label={form.fields.size} error={errors.size} full>
          <select id="f-size" name="size" defaultValue="" required aria-invalid={!!errors.size}>
            <option value="" disabled>
              {ui.choose}
            </option>
            {form.sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field name="task" label={form.fields.task} error={errors.task} full>
          <textarea
            id="f-task"
            name="task"
            placeholder={form.fields.taskPlaceholder}
            required
            aria-invalid={!!errors.task}
          />
        </Field>
        <Consent text={form.consent} error={errors.consent} />
      </div>
      <Honeypot id="f-website" />
      {status === "error" ? (
        <p id="form-error" className="lx-form-err" role="alert">
          {form.error}
        </p>
      ) : null}
      <button type="submit" className="lx-btn lx-form-submit" disabled={status === "sending"}>
        {status === "sending" ? form.sending : form.submit}
      </button>
    </form>
  );
}

/* --------------------------------------------------------------------------
 * L'appel final des pages intérieures : titre, chapeau, le formulaire de
 * diagnostic et, à côté, le téléphone, l'e-mail et la réservation. Tant que
 * l'envoi d'e-mails n'est pas configuré (`__ENVOI_PRET__`), la réservation
 * remplace le formulaire : personne ne remplit sept champs pour une erreur.
 * ------------------------------------------------------------------------ */
export function CtaPanel({
  form,
  title,
  text,
}: {
  form: FormContent;
  title?: string;
  text?: string;
}) {
  const { site, ui } = useContent();
  const { SITE } = site;
  const booking = site.bookingHref("");
  const contacts = (
    <ul className="lx-cta-side">
      <li>
        <span className="lx-label">{ui.byPhone}</span>
        <a href={SITE.phoneHref}>{SITE.phone}</a>
      </li>
      <li>
        <span className="lx-label">{ui.byEmail}</span>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </li>
      {booking && __ENVOI_PRET__ ? (
        <li>
          <span className="lx-label">{ui.inCalendar}</span>
          <a href={booking}>{form.success.cta}</a>
        </li>
      ) : null}
    </ul>
  );
  return (
    <Section id={form.id} label={form.eyebrow} title={title ?? form.title} lede={text ?? form.text}>
      {__ENVOI_PRET__ ? (
        <div className="lx-cta">
          <div className="lx-cta-form">
            <ContactForm form={form} />
          </div>
          {contacts}
        </div>
      ) : (
        <div className="lx-cta-direct">
          {booking ? (
            <a className="lx-btn" href={booking}>
              {form.success.cta}
            </a>
          ) : null}
          {contacts}
        </div>
      )}
    </Section>
  );
}

/* --------------------------------------------------------------------------
 * Le dossier sécurité : trois champs, puis le PDF s'ouvre et part par mail.
 * ------------------------------------------------------------------------ */
export function DossierCard({ blocs }: { blocs: BlocsContent }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailed, setMailed] = useState(true);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { ui } = useContent();
  const { FORM, SECURITE_DOSSIER, SECURITE_VERSION } = blocs;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = { ...readForm(e.currentTarget), source: pathname };
    setStatus("sending");
    try {
      const [{ dossierSchema, fieldErrors }, { requestDossier }] = await Promise.all([
        import("@/lib/forms"),
        import("@/lib/contact"),
      ]);
      const parsed = dossierSchema(ui.formErrors).safeParse(input);
      if (!parsed.success) {
        setErrors(fieldErrors(parsed.error));
        setStatus("idle");
        return;
      }
      setErrors({});
      const result = await requestDossier({ data: parsed.data });
      setMailed(result.delivered);
      setStatus("ok");
      window.open(result.file, "_blank", "noopener");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <Section
      id="dossier"
      label={SECURITE_DOSSIER.eyebrow}
      title={SECURITE_DOSSIER.title}
      lede={SECURITE_DOSSIER.text}
    >
      <p className="lx-meta lx-dossier-meta">
        {ui.dossierVersion(SECURITE_VERSION.version, SECURITE_VERSION.date)}
      </p>
      {status === "ok" ? (
        <div className="lx-form-ok" role="status">
          <p className="lx-h3">{SECURITE_DOSSIER.success.title}</p>
          <p>{mailed ? SECURITE_DOSSIER.success.text : SECURITE_DOSSIER.success.textNoMail}</p>
          <a className="lx-btn" href={SECURITE_VERSION.file} target="_blank" rel="noopener">
            {SECURITE_DOSSIER.success.link}
          </a>
        </div>
      ) : (
        <div className="lx-form-wrap">
          <form className="lx-form" onSubmit={onSubmit} noValidate>
            <div className="lx-form-grid">
              <Field name="d-name" label={SECURITE_DOSSIER.fields.name} error={errors.name}>
                <input
                  id="f-d-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field
                name="d-company"
                label={SECURITE_DOSSIER.fields.company}
                error={errors.company}
              >
                <input
                  id="f-d-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                  aria-invalid={!!errors.company}
                />
              </Field>
              <Field name="d-email" label={SECURITE_DOSSIER.fields.email} error={errors.email} full>
                <input
                  id="f-d-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  aria-invalid={!!errors.email}
                />
              </Field>
              <Consent text={SECURITE_DOSSIER.consent} error={errors.consent} id="d-consent" />
            </div>
            <Honeypot id="f-d-website" />
            {status === "error" ? (
              <p className="lx-form-err" role="alert">
                {SECURITE_DOSSIER.error}
              </p>
            ) : null}
            <button type="submit" className="lx-btn lx-form-submit" disabled={status === "sending"}>
              {status === "sending" ? FORM.sending : SECURITE_DOSSIER.submit}
            </button>
          </form>
        </div>
      )}
    </Section>
  );
}

/** Le lien vers le dossier, en bouton secondaire : vers la section de la page, ou vers la page sécurité. */
export function DossierButton({ label, local = false }: { label: string; local?: boolean }) {
  const { ui } = useContent();
  return local ? (
    <a className="lx-link" href="#dossier">
      {`${label} →`}
    </a>
  ) : (
    <L to={ui.paths.securite} hash="dossier" className="lx-link">
      {`${label} →`}
    </L>
  );
}
