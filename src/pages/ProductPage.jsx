import ProductConfigurator from "@/components/product/ProductConfigurator";
import ProductDetails from "@/components/product/ProductDetails";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductInfoStrip from "@/components/product/ProductInfoStrip";
import { productData, productSelectionDefaults } from "@/data/productData";
import useProductSelections from "@/hooks/useProductSelections";

function ProductPage() {
  const { selections, updateSelection } = useProductSelections(productSelectionDefaults);

  return (
    <main className="rh-page-shell">
      <section className="rh-product-shell">
        <div className="rh-media-column">
          <ProductGallery image={productData.media.hero} links={productData.quickLinks} />
        </div>

        <article className="rh-content-column">
          <div className="rh-content-stack rh-content-stack-main">
            <ProductInfoStrip panels={productData.infoPanels} />

            <ProductInfo product={productData} />

            <ProductConfigurator
              sizeField={productData.selectors.size}
              selectedSize={selections.size}
              onSizeChange={(value) => updateSelection(productData.selectors.size.id, value)}
              baseField={productData.selectors.base}
              selectedBase={selections.base}
              onBaseChange={(value) => updateSelection(productData.selectors.base.id, value)}
              finishField={productData.selectors.finish}
              selectedFinish={selections.finish}
              onFinishChange={(value) => updateSelection(productData.selectors.finish.id, value)}
              quantityField={productData.selectors.quantity}
              selectedQuantity={selections.quantity}
              onQuantityChange={(value) => updateSelection(productData.selectors.quantity.id, value)}
            />

            <ProductDetails details={productData.messaging} />
          </div>
        </article>
      </section>
    </main>
  );
}

export default ProductPage;
