import Link from "next/link";
import { PHOTOS, SITE } from "@/lib/siteData";

function placeholderUrl(label: string) {
  return `https://placehold.co/960x640/E7D6C4/5D3C28?text=${encodeURIComponent(label)}`;
}

const showcase = [
  {
    title: "Iced Tea Lemonade",
    text: "Bright and refreshing iced tea mixed with lemonade.",
    image: placeholderUrl("Iced Tea Lemonade"),
  },
  {
    title: "Pastel de Nata",
    text: "Flaky pastry with a creamy custard center.",
    image: placeholderUrl("Pastel de Nata"),
  },
  {
    title: "Milk Tea",
    text: "Smooth tea and milk with a balanced sweetness.",
    image: placeholderUrl("Milk Tea"),
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero tea-style-hero splash-only" aria-label="Redemption Coffee hero image">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="eyebrow">STATEN ISLAND</p>
          <h1 className="hero-brand-title">Redemption Coffee</h1>
          <p className="lede">Coffee, tea, pastries, and bites on Forest Ave.</p>
        </div>
      </section>

      <section className="section container">
        <div className="hero-content-dark">
          <p className="eyebrow dark">REDEMPTION COFFEE · STATEN ISLAND</p>
          <h1>Tea, coffee & pastries - reimagined.</h1>
          <p className="lede-dark">A modern neighborhood coffee bar with bold flavors, calm energy, and everyday favorites.</p>
          <div className="hero-actions">
            <a className="button dark" href={SITE.orderUrl} target="_blank" rel="noopener noreferrer">
              Order Now
            </a>
            <Link className="button outline" href="/menu">
              View Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section container intro-band">
        <p className="intro-kicker">Featured</p>
        <h2>Our Signatures</h2>
        <p className="intro-copy">
          Crafted drinks and pastries made to be your daily reset, from morning coffee runs to evening tea breaks.
        </p>
      </section>

      <section className="section container product-grid">
        {showcase.map((item) => (
          <article key={item.title} className="product-card">
            <img src={item.image} alt={item.title} loading="lazy" />
            <div className="product-copy">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="section container split tea-split">
        <div className="feature-media">
          <img src={PHOTOS.storefront} alt="Redemption Coffee storefront on Forest Ave" loading="lazy" />
        </div>
        <article className="copy-block">
          <p className="eyebrow dark">FOREST AVE LOCATION</p>
          <h2>Built for Your Daily Rhythm</h2>
          <p>
            Stop in for handcrafted drinks, fresh pastries, and a welcoming coffeehouse atmosphere in the heart of
            Staten Island.
          </p>
          <div className="hero-actions compact">
            <Link className="button dark" href="/locations">
              Find Us
            </Link>
            <a className="button warm" href={SITE.orderUrl} target="_blank" rel="noopener noreferrer">
              Start Order
            </a>
          </div>
        </article>
      </section>

      <section className="section container social-callout">
        <p className="intro-kicker">Follow Redemption Coffee</p>
        <h2>Stay Connected</h2>
        <div className="social-grid">
          <a className="social-card instagram" href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">
            <span className="social-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.3 1.5a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.1a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" />
              </svg>
            </span>
            <strong>Instagram</strong>
            <span>@redemptioncoffeesi</span>
          </a>
          <a className="social-card facebook" href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer">
            <span className="social-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.4 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-1 .3-1.7 1.8-1.7h1.5V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3.2h2.6V22h2.8Z" />
              </svg>
            </span>
            <strong>Facebook</strong>
            <span>Redemption Coffee</span>
          </a>
          <a className="social-card tiktok" href={SITE.socials.tiktok} target="_blank" rel="noopener noreferrer">
            <span className="social-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.6 3h2.7c.2 1.3.9 2.5 2.2 3.2v2.7a6.8 6.8 0 0 1-2.3-.6v6.3a5.5 5.5 0 1 1-5.5-5.5c.3 0 .5 0 .8.1v2.8a2.6 2.6 0 0 0-1-.2 2.7 2.7 0 1 0 2.7 2.7V3Z" />
              </svg>
            </span>
            <strong>TikTok</strong>
            <span>Watch our latest clips</span>
          </a>
        </div>
      </section>
    </main>
  );
}
