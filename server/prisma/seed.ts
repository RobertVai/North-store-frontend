import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { productImageUrls } from "./productImages.js";

type SeedProductLine = "CORE" | "TRANSIT" | "FIELD" | "STUDIO" | "AXIS";

type SeedColor = {
  name: string;
  hex: string;
};

type SeedProduct = {
  name: string;
  slug: string;
  categorySlug: string;
  line: SeedProductLine;
  description: string;
  priceInCents: number;
  previousPriceInCents?: number;
  badge?: string;
  isNew?: boolean;
  colors: SeedColor[];
  sizes: string[];
};

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required.");
}

const adapter = new PrismaPg({
  connectionString: databaseUrl,
});

const prisma = new PrismaClient({
  adapter,
});

const categories = [
  {
    name: "Sneakers",
    slug: "sneakers",
  },
  {
    name: "Clothing",
    slug: "clothing",
  },
  {
    name: "Accessories",
    slug: "accessories",
  },
];

const products: SeedProduct[] = [
  {
    name: "Vector Runner",
    slug: "vector-runner",
    categorySlug: "sneakers",
    line: "AXIS",
    description:
      "A lightweight everyday runner built around a layered technical upper and structured sole unit.",
    priceInCents: 18900,
    badge: "New",
    isNew: true,
    colors: [
      { name: "Bone", hex: "#d9d4ca" },
      { name: "Black", hex: "#171717" },
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
  },
  {
    name: "Axis Runner",
    slug: "axis-runner",
    categorySlug: "sneakers",
    line: "AXIS",
    description:
      "A streamlined technical sneaker combining breathable panels with a stable everyday sole.",
    priceInCents: 21000,
    badge: "New",
    isNew: true,
    colors: [
      { name: "Silver", hex: "#b8b8b5" },
      { name: "Graphite", hex: "#454545" },
    ],
    sizes: ["40", "41", "42", "43", "44"],
  },
  {
    name: "Terrain Low",
    slug: "terrain-low",
    categorySlug: "sneakers",
    line: "FIELD",
    description:
      "A low-profile trail-inspired sneaker designed for changing surfaces and everyday movement.",
    priceInCents: 17500,
    colors: [
      { name: "Sand", hex: "#c9bba4" },
      { name: "Olive", hex: "#696b5b" },
    ],
    sizes: ["41", "42", "43", "44", "45"],
  },
  {
    name: "Relay Sneaker",
    slug: "relay-sneaker",
    categorySlug: "sneakers",
    line: "TRANSIT",
    description:
      "A clean city sneaker with understated technical detailing and a lightweight everyday construction.",
    priceInCents: 19500,
    colors: [
      { name: "White", hex: "#efefeb" },
      { name: "Charcoal", hex: "#3e3e3e" },
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
  },
  {
    name: "Transit Hoodie",
    slug: "transit-hoodie",
    categorySlug: "clothing",
    line: "TRANSIT",
    description:
      "A heavyweight everyday hoodie with a relaxed silhouette, structured hood and minimal exterior detailing.",
    priceInCents: 14500,
    badge: "New",
    isNew: true,
    colors: [
      { name: "Washed Black", hex: "#282828" },
      { name: "Stone", hex: "#c4beb1" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Core Overshirt",
    slug: "core-overshirt",
    categorySlug: "clothing",
    line: "CORE",
    description:
      "A structured overshirt designed as a versatile outer layer for transitional weather.",
    priceInCents: 17500,
    badge: "New",
    isNew: true,
    colors: [
      { name: "Olive", hex: "#676858" },
      { name: "Black", hex: "#171717" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Form Tee",
    slug: "form-tee",
    categorySlug: "clothing",
    line: "CORE",
    description:
      "A clean heavyweight T-shirt with a boxy fit and restrained NØRTH detailing.",
    priceInCents: 6900,
    badge: "New",
    isNew: true,
    colors: [
      { name: "White", hex: "#f2f1ed" },
      { name: "Black", hex: "#161616" },
      { name: "Ash", hex: "#a8a8a3" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    name: "Field Shell",
    slug: "field-shell",
    categorySlug: "clothing",
    line: "FIELD",
    description:
      "A lightweight technical shell designed for wind, changing weather and daily layering.",
    priceInCents: 26000,
    previousPriceInCents: 31000,
    badge: "Sale",
    colors: [{ name: "Graphite", hex: "#3b3c3c" }],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Studio Crew",
    slug: "studio-crew",
    categorySlug: "clothing",
    line: "STUDIO",
    description:
      "A relaxed crewneck sweatshirt built for everyday layering with a clean, minimal finish.",
    priceInCents: 12000,
    colors: [
      { name: "Navy", hex: "#292d36" },
      { name: "Bone", hex: "#d9d4ca" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Layer Long Sleeve",
    slug: "layer-long-sleeve",
    categorySlug: "clothing",
    line: "STUDIO",
    description:
      "A soft long-sleeve layer with an understated silhouette designed for year-round wear.",
    priceInCents: 8500,
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "White", hex: "#efefeb" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "NØRTH Track Pant",
    slug: "north-track-pant",
    categorySlug: "clothing",
    line: "TRANSIT",
    description:
      "Relaxed technical track pants with an adjustable waist and clean everyday construction.",
    priceInCents: 13500,
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Stone", hex: "#c4beb1" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Technical Vest",
    slug: "technical-vest",
    categorySlug: "clothing",
    line: "FIELD",
    description:
      "A lightweight utility vest designed for layering with functional storage and a minimal profile.",
    priceInCents: 18500,
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Olive", hex: "#676858" },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Utility Crossbody",
    slug: "utility-crossbody",
    categorySlug: "accessories",
    line: "FIELD",
    description:
      "A compact crossbody bag designed around everyday carry, quick access and adjustable wear.",
    priceInCents: 9500,
    colors: [{ name: "Black", hex: "#171717" }],
    sizes: ["One Size"],
  },
  {
    name: "Ridge Cap",
    slug: "ridge-cap",
    categorySlug: "accessories",
    line: "CORE",
    description:
      "A lightweight everyday cap with an adjustable back and minimal embroidered branding.",
    priceInCents: 5500,
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Sand", hex: "#c9bba4" },
    ],
    sizes: ["One Size"],
  },
  {
    name: "Transit Beanie",
    slug: "transit-beanie",
    categorySlug: "accessories",
    line: "TRANSIT",
    description:
      "A ribbed cold-weather beanie with a clean folded cuff and subtle NØRTH branding.",
    priceInCents: 4500,
    colors: [
      { name: "Charcoal", hex: "#3e3e3e" },
      { name: "Bone", hex: "#d9d4ca" },
    ],
    sizes: ["One Size"],
  },
  {
    name: "Frame Tote",
    slug: "frame-tote",
    categorySlug: "accessories",
    line: "STUDIO",
    description:
      "A structured everyday tote with generous storage and a minimal exterior.",
    priceInCents: 8000,
    colors: [
      { name: "Natural", hex: "#d8d0c0" },
      { name: "Black", hex: "#171717" },
    ],
    sizes: ["One Size"],
  },
];

const createSkuPart = (value: string) => {
  return value
    .replaceAll("Ø", "O")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toUpperCase();
};

const createVariants = (product: SeedProduct) => {
  return product.colors.flatMap((color, colorIndex) =>
    product.sizes.map((size, sizeIndex) => ({
      sku: [
        "NR",
        createSkuPart(product.slug),
        createSkuPart(color.name),
        createSkuPart(size),
      ].join("-"),
      size,
      colorName: color.name,
      colorHex: color.hex,
      stock: 2 + ((colorIndex + sizeIndex) % 8),
    })),
  );
};

const seedCategories = async () => {
  for (const category of categories) {
    await prisma.category.upsert({
      where: {
        slug: category.slug,
      },
      update: {
        name: category.name,
      },
      create: category,
    });
  }
};

const seedProducts = async () => {
  for (const product of products) {
    const variants = createVariants(product);
    const imageUrl = productImageUrls[product.slug];

    if (!imageUrl) {
      throw new Error(`Image URL is missing for product "${product.slug}".`);
    }

    const productData = {
      name: product.name,
      description: product.description,
      line: product.line,
      priceInCents: product.priceInCents,
      previousPriceInCents: product.previousPriceInCents ?? null,
      badge: product.badge ?? null,
      isNew: product.isNew ?? false,
      isActive: true,

      category: {
        connect: {
          slug: product.categorySlug,
        },
      },
    };

    await prisma.product.upsert({
      where: {
        slug: product.slug,
      },

      update: {
        ...productData,

        images: {
          deleteMany: {},
          create: [
            {
              url: imageUrl,
              altText: product.name,
              position: 0,
            },
          ],
        },

        variants: {
          deleteMany: {},
          create: variants,
        },
      },

      create: {
        slug: product.slug,
        ...productData,

        images: {
          create: [
            {
              url: imageUrl,
              altText: product.name,
              position: 0,
            },
          ],
        },

        variants: {
          create: variants,
        },
      },
    });
  }
};

const main = async () => {
  console.log("Seeding NØRTH database...");

  await seedCategories();
  await seedProducts();

  const categoryCount = await prisma.category.count();
  const productCount = await prisma.product.count();
  const variantCount = await prisma.productVariant.count();
  const imageCount = await prisma.productImage.count();

  console.log(`Categories: ${categoryCount}`);
  console.log(`Products: ${productCount}`);
  console.log(`Variants: ${variantCount}`);
  console.log(`Images: ${imageCount}`);

  console.log("NØRTH database seeded successfully.");
};

main()
  .catch((error) => {
    console.error("Database seed failed.");
    console.error(error);

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
