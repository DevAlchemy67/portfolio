import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import Section from './Section';
import { profile } from '../data/portfolio';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: '', email: '', subject: 'Hello Tasha', message: '' };

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
    errors.email = 'Enter a valid email address.';
  if (fields.subject.trim().length < 3) errors.subject = 'Add a short subject.';
  if (fields.message.trim().length < 15)
    errors.message = 'A little more detail, please (15+ characters).';
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const body = `${fields.message}\n\n— ${fields.name} (${fields.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      fields.subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-surface/70 px-4 py-3 text-sm text-ink placeholder:text-muted transition-colors focus:outline-none focus:border-brand';

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's build something <span className="grad-text">together</span>.
        </>
      }
      intro="Looking for an intern, a junior developer, or a teammate for a side project? I reply within a day."
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="reveal space-y-4">
          <button
            onClick={copyEmail}
            className="grad-ring glass flex w-full items-center gap-4 p-4 text-left transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
              <Mail className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs uppercase tracking-wider text-muted">Email</span>
              <span className="block truncate text-sm text-ink">{profile.email}</span>
            </span>
            <span className="ml-auto text-muted" aria-hidden="true">
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
            </span>
            <span className="sr-only">Copy email address</span>
          </button>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="grad-ring glass flex items-center gap-4 p-4 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
              <Github className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wider text-muted">GitHub</span>
              <span className="block text-sm text-ink">@{profile.githubUser}</span>
            </span>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="grad-ring glass flex items-center gap-4 p-4 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-aqua/10 text-aqua">
              <Linkedin className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wider text-muted">LinkedIn</span>
              <span className="block text-sm text-ink">Connect with me</span>
            </span>
          </a>

          <p className="flex items-center gap-2 px-1 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.location} · open to remote and hybrid
          </p>
        </div>

        <div className="reveal grad-ring glass p-6 sm:p-8" style={{ transitionDelay: '80ms' }}>
          {sent ? (
            <div className="flex flex-col items-start gap-3 py-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-500">
                <Check className="h-6 w-6" />
              </span>
              <h3 className="font-display text-xl font-semibold">Your email client is open</h3>
              <p className="max-w-sm text-sm text-muted">
                Hit send there and the message lands in my inbox. If nothing opened, copy the
                address on the left and mail me directly.
              </p>
              <button
                onClick={() => {
                  setSent(false);
                  setFields(empty);
                }}
                className="btn-ghost mt-1"
              >
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    value={fields.name}
                    onChange={update('name')}
                    placeholder="Jordan Lee"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`mt-2 ${inputBase} ${errors.name ? 'border-rose-500' : 'border-line'}`}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={fields.email}
                    onChange={update('email')}
                    placeholder="you@company.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`mt-2 ${inputBase} ${errors.email ? 'border-rose-500' : 'border-line'}`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-medium uppercase tracking-wider text-muted">
                  Subject
                </label>
                <input
                  id="subject"
                  value={fields.subject}
                  onChange={update('subject')}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={`mt-2 ${inputBase} ${errors.subject ? 'border-rose-500' : 'border-line'}`}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-muted">
                    Message
                  </label>
                  <span className="text-xs text-muted tnum">{fields.message.length}/600</span>
                </div>
                <textarea
                  id="message"
                  rows={5}
                  maxLength={600}
                  value={fields.message}
                  onChange={update('message')}
                  placeholder="Tell me about the role, the team, or the project…"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`mt-2 resize-y ${inputBase} ${errors.message ? 'border-rose-500' : 'border-line'}`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn-primary">
                  <Send className="h-4 w-4" />
                  Send message
                </button>
                <p className="text-xs text-muted">
                  Opens your mail app with everything filled in — no data stored anywhere.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
