const PHOTOS = {
  home: "photo-1523240795612-9a054b0db644",
  learn: "/assets/learn-software-research.png",
  topics: "photo-1516321318423-f06f85e504b3",
  plan: "/assets/my-plan-research.png",
  library: "photo-1481627834876-b7833e8f5570",
  saved: "photo-1455390582262-044cdead277a",
};

export default function PageHero({ image, eyebrow, title, description, className = "" }) {
  const photo = PHOTOS[image] || PHOTOS.home;
  const photoSrc = photo.startsWith("/")
    ? photo
    : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1000&q=82`;
  return (
    <header className={`page-hero ${className}`}>
      <div className="page-hero-copy">
        {eyebrow && <span className="page-eyebrow"><span />{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <div className="page-hero-visual" aria-hidden="true">
        <img src={photoSrc} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        <span className="hero-visual-wash" />
        <span className="hero-visual-caption">RESEARCH · IDEAS · PROGRESS</span>
      </div>
      <span className="page-hero-orb" aria-hidden="true" />
    </header>
  );
}
