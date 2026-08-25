function ProductInfo({ product }) {
  const { pricing } = product;

  return (
    <header className="rh-product-header">
      <h1 className="rh-product-title">
        {product.title}
      </h1>

      {pricing.promo ? (
        <div className="rh-price-block">
          <p className="rh-price-promo-label">{pricing.promo.savingsLabel}</p>
          <p className="rh-price-promo-line">
            <span className="rh-price-promo-member">{pricing.promo.member}</span>
            <span className="rh-price-divider"> / </span>
            <span className="rh-price-promo-regular">{pricing.promo.regular}</span>
          </p>
        </div>
      ) : null}

      <p className="rh-price-line">
        <span className="rh-price-label">{pricing.label}</span>{" "}
        <span className="rh-price-value">{pricing.member}</span>
        <span className="rh-price-divider"> / </span>
        <span className="rh-price-value">{pricing.regular}</span>
      </p>
    </header>
  );
}

export default ProductInfo;
