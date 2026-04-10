import { SITE } from "@/lib/siteData";

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero contact-hero">
        <div className="container">
          <p className="eyebrow">CONTACT</p>
          <h1>Say Hello</h1>
          <p className="lede-sm">Questions, catering inquiries, or partnership opportunities.</p>
        </div>
      </section>

      <section className="section container split tea-split">
        <article className="copy-block">
          <p className="eyebrow dark">CONTACT INFO</p>
          <h2>Let&apos;s Connect</h2>
          <p>{SITE.address}</p>
          <p>{SITE.phone}</p>
          <p>{SITE.email}</p>
          <a className="button dark" href={SITE.orderUrl} target="_blank" rel="noopener noreferrer">
            Order on Grubhub
          </a>
          <div className="social-grid compact">
            <a className="social-card instagram" href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">
              <span className="social-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.3 1.5a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.1a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" />
                </svg>
              </span>
              <strong>Instagram</strong>
            </a>
            <a className="social-card facebook" href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer">
              <span className="social-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.4 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-1 .3-1.7 1.8-1.7h1.5V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3.2h2.6V22h2.8Z" />
                </svg>
              </span>
              <strong>Facebook</strong>
            </a>
            <a className="social-card tiktok" href={SITE.socials.tiktok} target="_blank" rel="noopener noreferrer">
              <span className="social-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.6 3h2.7c.2 1.3.9 2.5 2.2 3.2v2.7a6.8 6.8 0 0 1-2.3-.6v6.3a5.5 5.5 0 1 1-5.5-5.5c.3 0 .5 0 .8.1v2.8a2.6 2.6 0 0 0-1-.2 2.7 2.7 0 1 0 2.7 2.7V3Z" />
                </svg>
              </span>
              <strong>TikTok</strong>
            </a>
          </div>
        </article>

        <article className="form-block">
          <h2>Send a Message</h2>
          <form className="contact-form" action={`mailto:${SITE.email}`} method="post" encType="text/plain">
            <label>
              Name
              <input name="name" type="text" required />
            </label>
            <label>
              Email
              <input name="email" type="email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>
            <button type="submit" className="button dark full">
              Send Message
            </button>
          </form>
        </article>
      </section>
    </main>
  );
}
