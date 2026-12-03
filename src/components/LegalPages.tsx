import React, {useState} from 'react';
import {ArrowLeft, Check, Copy, ExternalLink, Mail, Send} from 'lucide-react';
import {LegalAndTrustBundle, PageRoute} from '../i18n/types';

interface LegalPagesProps {
  page: Exclude<PageRoute, 'home'>;
  legal: LegalAndTrustBundle;
  onBackHome: () => void;
  onOpenCookieSettings: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({
  page,
  legal,
  onBackHome,
  onOpenCookieSettings,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(legal.contactTopics[0] ?? 'Support');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contacto@bastelar.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (name.trim().length < 2 || !emailOk || message.trim().length < 10) {
      setFormState('error');
      return;
    }

    const subject = encodeURIComponent(`[PokerCue] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:contacto@bastelar.com?subject=${subject}&body=${body}`;
    setFormState('success');
  };

  return (
    <article className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-8 space-y-6">
      <div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          {legal.backToTool}
        </button>
      </div>

      {page === 'about' && (
        <div className="space-y-6 max-w-3xl">
          <header className="space-y-2 pb-4 border-b border-slate-200">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {legal.aboutTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">{legal.aboutLead}</p>
          </header>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
            {legal.aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <section className="pt-4 border-t border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">{legal.aboutPrinciplesTitle}</h2>
            <ul className="list-disc ps-5 space-y-2 text-sm text-slate-700">
              {legal.aboutPrinciples.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {page === 'privacy' && (
        <div className="space-y-6 max-w-3xl">
          <header className="space-y-1.5 pb-4 border-b border-slate-200">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {legal.privacyTitle}
            </h1>
            <p className="text-xs text-slate-500">{legal.privacyUpdated}</p>
          </header>

          <div className="space-y-6">
            {legal.privacySections.map((sec, idx) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
                {idx === 1 && (
                  <ul className="pt-1 space-y-1.5 text-sm">
                    <li>
                      <a
                        href="https://adssettings.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline"
                      >
                        {legal.privacyAdSenseOptOutLabel}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.aboutads.info"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline"
                      >
                        {legal.privacyAboutAdsLabel}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      )}

      {page === 'cookies' && (
        <div className="space-y-6 max-w-4xl">
          <header className="space-y-1.5 pb-4 border-b border-slate-200">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {legal.cookiesTitle}
            </h1>
            <p className="text-xs text-slate-500">{legal.cookiesUpdated}</p>
          </header>

          <p className="text-sm leading-relaxed text-slate-700">{legal.cookiesIntro}</p>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  {legal.cookiesTableHeaders.map((h) => (
                    <th key={h} className="py-3 px-4 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {legal.cookiesRows.map((row) => (
                  <tr key={row[0]}>
                    <td className="py-3 px-4 font-mono-tabular font-semibold text-slate-900">
                      {row[0]}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row[1]}</td>
                    <td className="py-3 px-4 text-slate-600">{row[2]}</td>
                    <td className="py-3 px-4 font-mono-tabular text-slate-600 whitespace-nowrap">
                      {row[3]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <h2 className="text-base font-bold text-slate-900">{legal.cookiesManageTitle}</h2>
            <p className="text-sm text-slate-600">{legal.cookiesManageBody}</p>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
            >
              {legal.cookiesManageBtn}
            </button>
          </section>
        </div>
      )}

      {page === 'legal' && (
        <div className="space-y-6 max-w-3xl">
          <header className="space-y-1.5 pb-4 border-b border-slate-200">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {legal.legalTitle}
            </h1>
            <p className="text-xs text-slate-500">{legal.legalUpdated}</p>
          </header>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">{legal.legalIdentityTitle}</h2>
            <dl className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
              {legal.legalIdentityItems.map((item) => (
                <div
                  key={item.label}
                  className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="font-semibold text-slate-700">{item.label}</dt>
                  <dd className="sm:col-span-2 text-slate-900 break-words">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="space-y-5">
            {legal.legalSections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h2 className="text-base font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-sm leading-relaxed text-slate-700">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      )}

      {page === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <header className="space-y-2 pb-4 border-b border-slate-200">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {legal.contactTitle}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">{legal.contactIntro}</p>
            </header>

            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900">{legal.contactReasonsTitle}</h2>
              <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-600">
                {legal.contactReasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
              <div className="text-xs font-semibold text-slate-500">
                {legal.contactDirectEmailLabel}
              </div>
              <a
                href="mailto:contacto@bastelar.com"
                className="inline-flex items-center gap-2 text-sm font-mono-tabular font-bold text-[#1E40AF] hover:underline"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                contacto@bastelar.com
              </a>
              <div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                      {legal.contactEmailCopied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      {legal.contactCopyEmailBtn}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {legal.contactFormName}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1E40AF]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {legal.contactFormEmail}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1E40AF]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {legal.contactFormTopic}
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1E40AF]"
              >
                {legal.contactTopics.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {legal.contactFormMessage}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {legal.contactFormSubmit}
            </button>

            {formState === 'success' && (
              <p className="text-xs font-semibold text-[#047857]">{legal.contactFormSuccess}</p>
            )}
            {formState === 'error' && (
              <p className="text-xs font-semibold text-[#DC2626]">{legal.contactFormError}</p>
            )}
          </form>
        </div>
      )}
    </article>
  );
};
