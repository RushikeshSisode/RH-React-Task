function ProductDetails({ details }) {
  return (
    <section className="rh-product-details" aria-label="Product delivery and return details">
      <p className="rh-product-detail-copy">
        {details.delivery.prefix}{" "}
        <button type="button" className="rh-product-detail-link">
          {details.delivery.zipCode}
        </button>
      </p>

      <p className="rh-product-detail-copy">
        <button type="button" className="rh-product-detail-link">
          {details.shipping.text}
        </button>
      </p>

      <p className="rh-product-detail-copy">
        {details.returns.prefix}{" "}
        <button type="button" className="rh-product-detail-link">
          {details.returns.linkLabel}
        </button>
      </p>

      <p className="rh-product-sku">{details.sku}</p>
    </section>
  );
}

export default ProductDetails;
