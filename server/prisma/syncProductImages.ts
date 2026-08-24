import { prisma } from "../src/config/database.js";
import { productImageUrls } from "./productImages.js";

const syncProductImages = async () => {
  for (const [productSlug, imageUrl] of Object.entries(productImageUrls)) {
    const product = await prisma.product.findUnique({
      where: {
        slug: productSlug,
      },
      select: {
        id: true,
        name: true,
      },
    });

    if (!product) {
      throw new Error(`Product "${productSlug}" was not found.`);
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
          url: imageUrl,
          altText: `${product.name} product image`,
          position: 0,
        },
      }),
    ]);
  }

  console.log(`Synced ${Object.keys(productImageUrls).length} product images.`);
};

syncProductImages()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
