function ProductGallery({ image, links }) {
  return (
    <aside className="rh-media-panel">
      <figure className="rh-media-frame">
        <div className="rh-media-image-wrap">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="rh-media-image"
          />
        </div>
      </figure>

      <nav aria-label="Product related links" className="rh-media-links">
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            aria-label={link.ariaLabel}
            className={`rh-media-link ${
              link.tone === "accent" ? "rh-media-link-accent" : "rh-media-link-default"
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default ProductGallery;
