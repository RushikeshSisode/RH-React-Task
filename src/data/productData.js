import { imageAssets } from "@/assets";

export const productData = {
  id: "aero-round-dining-table",
  title: "Aero Round Dining Table",
  pricing: {
    label: "Configured price",
    member: "$2,195 Member",
    regular: "$3,140 Regular",
    promo: {
      savingsLabel: "Save 40%",
      member: "Starting at $1,185 Member Sale",
      regular: "$1,995 Regular",
    },
  },
  media: {
    hero: {
      src: imageAssets.productTableDark,
      alt: "Aero round dining table",
      width: 620,
      height: 400,
    },
    alternate: {
      src: imageAssets.productTable,
      alt: "Aero round dining table in a lighter finish",
    },
  },
  quickLinks: [
    {
      id: "in-stock",
      label: "View In Stock Items",
      tone: "default",
      ariaLabel: "View in stock items",
    },
    {
      id: "sale",
      label: "View Sale Items",
      tone: "accent",
      ariaLabel: "View sale items",
    },
  ],
  selectors: {
    size: {
      id: "size",
      label: "Size",
      defaultValue: "42\" diam.",
      options: [
        "30\" diam.",
        "36\" diam.",
        "42\" diam.",
        "50\" diam.",
        "60\" diam.",
        "72\" diam.",
      ],
    },
    base: {
      id: "base",
      label: "Base",
      defaultValue: "Cast Iron",
      options: [
        "Antiqued Brass",
        "Warm Bronze",
        "Cast Iron",
        "Antiqued Pewter",
      ],
    },
    finish: {
      id: "finish",
      label: "Finish",
      defaultValue: "Black Oak",
      options: [
        "Ash Grey Oak",
        "Greige Oak",
        "Brown Oak",
        "Light Oak",
        "Natural Oak",
        "Black Oak",
        "Dark Brown Walnut",
      ],
    },
    quantity: {
      id: "quantity",
      label: "QTY",
      defaultValue: "6",
      options: Array.from({ length: 23 }, (_, index) => String(index + 1)),
    },
  },
  messaging: {
    delivery: {
      prefix: "Ready for delivery between 11/05/26 and 11/11/26 for",
      zipCode: "94925.",
    },
    shipping: {
      text: "Unlimited Furniture Delivery for $299 to 94925",
    },
    returns: {
      prefix: "This item can be returned within 30 days of delivery. Learn more about our",
      linkLabel: "Return Policy.",
    },
    sku: "Item 10006556 BKME",
  },
  infoPanels: [
    {
      id: "seating-guide",
      label: "Seating Guide",
    },
    {
      id: "care",
      label: "Care",
    },
  ],
};

export const productSelectionDefaults = {
  size: productData.selectors.size.defaultValue,
  base: productData.selectors.base.defaultValue,
  finish: productData.selectors.finish.defaultValue,
  quantity: productData.selectors.quantity.defaultValue,
};
