function ProductInfoStrip({ panels }) {
  return (
    <section className="rh-info-strip" aria-label="Product information links">
      {panels.map((panel) => (
        <button key={panel.id} type="button" className="rh-info-strip-row">
          <span className="rh-info-strip-label">{panel.label}</span>
          <span className="rh-info-strip-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="m8 5 5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      ))}
    </section>
  );
}

export default ProductInfoStrip;
