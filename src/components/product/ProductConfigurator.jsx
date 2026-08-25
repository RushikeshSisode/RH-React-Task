import AddToCartButton from "@/components/ui/AddToCartButton";
import SelectField from "@/components/ui/SelectField";

function ProductConfigurator({
  sizeField,
  selectedSize,
  onSizeChange,
  baseField,
  selectedBase,
  onBaseChange,
  finishField,
  selectedFinish,
  onFinishChange,
  quantityField,
  selectedQuantity,
  onQuantityChange,
}) {
  return (
    <section className="rh-configurator" aria-label="Product configuration">
      <div className="rh-configurator-grid">
        <div className="rh-configurator-left">
          <div className="rh-configurator-field rh-configurator-field-size">
            <SelectField
              id={sizeField.id}
              label={sizeField.label}
              value={selectedSize}
              options={sizeField.options}
              onChange={onSizeChange}
            />
          </div>

          <div className="rh-configurator-field rh-configurator-field-base">
            <SelectField
              id={baseField.id}
              label={baseField.label}
              value={selectedBase}
              options={baseField.options}
              onChange={onBaseChange}
            />
          </div>
        </div>

        <div className="rh-configurator-right">
          <div className="rh-configurator-field rh-configurator-field-finish">
            <SelectField
              id={finishField.id}
              label={finishField.label}
              value={selectedFinish}
              options={finishField.options}
              onChange={onFinishChange}
            />
          </div>

          <div className="rh-configurator-field rh-configurator-field-quantity">
            <SelectField
              id={quantityField.id}
              label={quantityField.label}
              value={selectedQuantity}
              options={quantityField.options}
              onChange={onQuantityChange}
            />
          </div>

          <div className="rh-configurator-cta">
            <AddToCartButton />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductConfigurator;
