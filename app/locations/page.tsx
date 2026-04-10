import { SITE } from "@/lib/siteData";

export default function LocationsPage() {
  return (
    <main>
      <section className="page-hero locations-hero">
        <div className="container">
          <p className="eyebrow">LOCATIONS</p>
          <h1>Visit Redemption Coffee</h1>
          <p className="lede-sm">A Staten Island neighborhood coffee experience.</p>
        </div>
      </section>

      <section className="section container split tea-split">
        <article className="copy-block">
          <p className="eyebrow dark">FOREST AVE</p>
          <h2>572 Forest Ave</h2>
          <p>{SITE.address}</p>
          <p>Usual hours: daily morning through evening.</p>
          <p>Hours can change on holidays and special dates. See live ordering hours on Grubhub.</p>
          <a className="button dark" href={SITE.orderUrl} target="_blank" rel="noopener noreferrer">
            View Live Hours
          </a>
        </article>
        <div className="map-wrap">
          <iframe
            title="Redemption Coffee map"
            src="https://www.google.com/maps?q=572+Forest+Ave,+Staten+Island,+NY+10310&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
