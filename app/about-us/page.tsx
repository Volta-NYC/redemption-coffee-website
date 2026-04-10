export default function AboutPage() {
  return (
    <main>
      <section className="page-hero about-hero">
        <div className="container">
          <p className="eyebrow">ABOUT US</p>
          <h1>Neighborhood Energy, Elevated</h1>
          <p className="lede-sm">A modern cafe built around quality drinks, quality service, and everyday comfort.</p>
        </div>
      </section>

      <section className="section container split tea-split">
        <div className="placeholder-media">ABOUT IMAGE PLACEHOLDER</div>
        <article className="copy-block">
          <p className="eyebrow dark">OUR STORY</p>
          <h2>Rooted in Staten Island</h2>
          <p>
            Redemption Coffee brings together specialty coffee, tea-forward beverages, and bakery favorites in a
            welcoming local setting.
          </p>
          <p>
            Our focus is simple: consistent quality, thoughtful service, and a space that feels good to come back to.
          </p>
        </article>
      </section>
    </main>
  );
}
