import productPlaceholder from "../assets/images/product-placeholder.svg";
import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "product-001",
    name: "Vector Runner",
    slug: "vector-runner",
    category: "Sneakers",
    price: 189,
    image: productPlaceholder,
    colors: [
      {
        name: "Bone",
        hex: "#d9d4ca",
      },
      {
        name: "Black",
        hex: "#171717",
      },
    ],
    badge: "New",
    isNew: true,
  },
  {
    id: "product-002",
    name: "Axis Runner",
    slug: "axis-runner",
    category: "Sneakers",
    price: 210,
    image: productPlaceholder,
    colors: [
      {
        name: "Silver",
        hex: "#b8b8b5",
      },
      {
        name: "Graphite",
        hex: "#454545",
      },
    ],
    isNew: true,
  },
  {
    id: "product-003",
    name: "Transit Hoodie",
    slug: "transit-hoodie",
    category: "Clothing",
    price: 145,
    image: productPlaceholder,
    colors: [
      {
        name: "Washed Black",
        hex: "#282828",
      },
      {
        name: "Stone",
        hex: "#c4beb1",
      },
    ],
    badge: "New",
    isNew: true,
  },
  {
    id: "product-004",
    name: "Core Overshirt",
    slug: "core-overshirt",
    category: "Clothing",
    price: 175,
    image: productPlaceholder,
    colors: [
      {
        name: "Olive",
        hex: "#676858",
      },
      {
        name: "Black",
        hex: "#171717",
      },
    ],
    isNew: true,
  },
  {
    id: "product-005",
    name: "Form Tee",
    slug: "form-tee",
    category: "Clothing",
    price: 69,
    image: productPlaceholder,
    colors: [
      {
        name: "White",
        hex: "#f2f1ed",
      },
      {
        name: "Black",
        hex: "#161616",
      },
      {
        name: "Ash",
        hex: "#a8a8a3",
      },
    ],
    isNew: true,
  },
  {
    id: "product-006",
    name: "Field Shell",
    slug: "field-shell",
    category: "Clothing",
    price: 260,
    previousPrice: 310,
    image: productPlaceholder,
    colors: [
      {
        name: "Graphite",
        hex: "#3b3c3c",
      },
    ],
    badge: "Sale",
    isNew: true,
  },
  {
    id: "product-007",
    name: "Utility Crossbody",
    slug: "utility-crossbody",
    category: "Accessories",
    price: 95,
    image: productPlaceholder,
    colors: [
      {
        name: "Black",
        hex: "#171717",
      },
    ],
    isNew: true,
  },
  {
    id: "product-008",
    name: "Ridge Cap",
    slug: "ridge-cap",
    category: "Accessories",
    price: 55,
    image: productPlaceholder,
    colors: [
      {
        name: "Black",
        hex: "#171717",
      },
      {
        name: "Sand",
        hex: "#c7bba6",
      },
    ],
    isNew: true,
  },
];
