import { useState, type FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Placeholder submit handler — wire up to a real endpoint or email
    // service (Formspree, Resend, etc.) when ready.
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 pt-14 pb-24">
      <div className="max-w-2xl">
        <span className="gold-hr-left block mb-4" />
        <h1 className="font-[var(--font-display)] text-5xl text-[var(--color-charcoal)]">
          Get in Touch
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-charcoal-soft)]">
          Questions about sizing, care, or a custom piece? Send a note below
          or stop by the studio — we reply within one business day.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-14">
        {/* Form */}
        <div className="md:col-span-7">
          {submitted ? (
            <div className="border border-[var(--color-line)] bg-[var(--color-ivory-deep)] p-10">
              <h2 className="font-[var(--font-display)] text-2xl text-[var(--color-charcoal)]">
                Message sent.
              </h2>
              <p className="mt-3 text-sm text-[var(--color-charcoal-soft)]">
                Thank you for writing in. We'll get back to you at the email
                address you provided within one business day.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm border-b border-[var(--color-gold)] pb-0.5 text-[var(--color-charcoal)] hover:text-[var(--color-gold-deep)] hover:border-[var(--color-gold-deep)] transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-[0.15em] text-[var(--color-charcoal-soft)]">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="mt-2 w-full border-0 border-b border-[var(--color-line)] bg-transparent px-0 py-2.5 text-[15px] text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal-soft)]/50 focus:border-[var(--color-gold-deep)] focus:outline-none focus:ring-0 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-[var(--color-charcoal-soft)]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@email.com"
                    className="mt-2 w-full border-0 border-b border-[var(--color-line)] bg-transparent px-0 py-2.5 text-[15px] text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal-soft)]/50 focus:border-[var(--color-gold-deep)] focus:outline-none focus:ring-0 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-[0.15em] text-[var(--color-charcoal-soft)]">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  defaultValue="General inquiry"
                  className="mt-2 w-full border-0 border-b border-[var(--color-line)] bg-transparent px-0 py-2.5 text-[15px] text-[var(--color-charcoal)] focus:border-[var(--color-gold-deep)] focus:outline-none focus:ring-0 transition-colors"
                >
                  <option>General inquiry</option>
                  <option>Sizing & fit</option>
                  <option>Custom order</option>
                  <option>Repairs & care</option>
                  <option>Press</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.15em] text-[var(--color-charcoal-soft)]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us a little about what you're looking for..."
                  className="mt-2 w-full resize-none border-0 border-b border-[var(--color-line)] bg-transparent px-0 py-2.5 text-[15px] text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal-soft)]/50 focus:border-[var(--color-gold-deep)] focus:outline-none focus:ring-0 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center bg-[var(--color-charcoal)] px-9 py-3.5 text-sm tracking-wide text-[var(--color-ivory)] transition-colors hover:bg-[var(--color-gold-deep)]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Store details */}
        <div className="md:col-span-5">
          <div className="border border-[var(--color-line)] p-8 md:p-10">
            <h2 className="font-[var(--font-display)] text-2xl text-[var(--color-charcoal)]">
              Visit the Studio
            </h2>
            <hr className="gold-hr-left my-5" />
            <dl className="space-y-5 text-sm text-[var(--color-charcoal-soft)]">
              <div>
                <dt className="uppercase tracking-[0.15em] text-xs text-[var(--color-gold-deep)]">Address</dt>
                <dd className="mt-1.5 leading-relaxed">
                  14 Wren Lane
                  <br />
                  Thrissur, Kerala 680001
                  <br />
                  India
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.15em] text-xs text-[var(--color-gold-deep)]">Hours</dt>
                <dd className="mt-1.5 leading-relaxed">
                  Tuesday – Sunday, 11am – 7pm
                  <br />
                  Closed Mondays
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.15em] text-xs text-[var(--color-gold-deep)]">Email</dt>
                <dd className="mt-1.5 leading-relaxed">hello@aureline-ornaments.com</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.15em] text-xs text-[var(--color-gold-deep)]">Phone</dt>
                <dd className="mt-1.5 leading-relaxed">+91 98765 43210</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
