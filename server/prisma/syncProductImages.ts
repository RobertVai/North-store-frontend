import { prisma } from "../src/config/database.js";

const productImages = [
  {
    name: "Vector Runner",
    url: "/images/products/vector-runner.jpg",
  },
  {
    name: "Axis Runner",
    url: "/images/products/axis-runner.jpg",
  },
  {
    name: "Terrain Low",
    url: "/images/products/terrain-low.jpg",
  },
  {
    name: "Relay Sneaker",
    url: "/images/products/relay-sneaker.jpg",
  },
  {
    name: "Transit Hoodie",
    url: "/images/products/transit-hoodie.jpg",
  },
  {
    name: "Core Overshirt",
    url: "/images/products/core-overshirt.jpg",
  },
  {
    name: "Form Tee",
    url: "/images/products/form-tee.jpg",
  },
  {
    name: "Field Shell",
    url: "/images/products/field-shell.jpg",
  },
  {
    name: "Studio Crew",
    url: "/images/products/studio-crew.jpg",
  },
  {
    name: "Layer Long Sleeve",
    url: "/images/products/layer-long-sleeve.jpg",
  },
  {
    name: "NØRTH Track Pant",
    url: "/images/products/track-pant.jpg",
  },
  {
    name: "Technical Vest",
    url: "/images/products/technical-vest.jpg",
  },
  {
    name: "Utility Crossbody",
    url: "/images/products/utility-crossbody.jpg",
  },
  {
    name: "Ridge Cap",
    url: "/images/products/ridge-cap.jpg",
  },
  {
    name: "Transit Beanie",
    url: "/images/products/transit-beanie.jpg",
  },
  {
    name: "Frame Tote",
    url: "/images/products/frame-tote.jpg",
  },
] as const;

const syncProductImages = async () => {
  for (const productImage of productImages) {
    const product = await prisma.product.findFirst({
      where: {
        name: productImage.name,
      },
      select: {
        id: true,
        name: true,
      },
    });

    if (!product) {
      throw new Error(`Product "${productImage.name}" was not found.`);
    }

    await prisma.$transaction([
      prisma.productImage.deleteMany({
        where: {
          productId: product.id,
        },
      }),

      prisma.productImage.create({
        data: {
          productId: product.id,
          url: productImage.url,
          altText: `${product.name} product image`,
          position: 0,
        },
      }),
    ]);
  }

  console.log(`Synced ${productImages.length} product images.`);
};

syncProductImages()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
