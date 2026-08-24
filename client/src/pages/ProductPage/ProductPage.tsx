import { Link, useParams } from "react-router";

import Container from "../../components/common/Container/Container";
import ProductGallery from "../../components/product/ProductGallery/ProductGallery";
import ProductGrid from "../../components/product/ProductGrid/ProductGrid";
import ProductInformation from "../../components/product/ProductInformation/ProductInformation";
import ProductPurchasePanel from "../../components/product/ProductPurchasePanel/ProductPurchasePanel";

import { useProductQuery } from "../../hooks/queries/useProductQuery";
import { useProductsQuery } from "../../hooks/queries/useProductsQuery";

import { paths } from "../../router/paths";
import { ApiError } from "../../services/apiClient";

import styles from "./ProductPage.module.css";

const ProductPage = () => {
  const { slug } = useParams<{
    slug: string;
  }>();

  const productQuery = useProductQuery(slug);

  const product = productQuery.data;

  const relatedProductsQueryString = product
    ? `category=${encodeURIComponent(product.category.toLowerCase())}`
    : "";

  const relatedProductsQuery = useProductsQuery(
    relatedProductsQueryString,
    Boolean(product),
  );

  if (productQuery.isPending) {
    return (
      <Container>
        <div className={styles["product-not-found"]} aria-live="polite">
          <p>NØRTH</p>

          <h1>Loading product</h1>
        </div>
      </Container>
    );
  }

  if (productQuery.isError) {
    const isNotFound =
      productQuery.error instanceof ApiError &&
      productQuery.error.status === 404;

    return (
      <Container>
        <div className={styles["product-not-found"]}>
          <p>NØRTH</p>

          <h1>{isNotFound ? "Product not found" : "Unable to load product"}</h1>

          <Link to={paths.shop.root}>Return to shop</Link>
        </div>
      </Container>
    );
  }

  if (!product) {
    return null;
  }

  const relatedProducts = (relatedProductsQuery.data ?? [])
    .filter((relatedProduct) => relatedProduct.id !== product.id)
    .slice(0, 4);

  return (
    <div className={styles["product-page"]}>
      <Container>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to={paths.home}>Home</Link>
            </li>

            <li>
              <Link to={paths.shop.root}>Shop</Link>
            </li>

            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className={styles["product-layout"]}>
          <ProductGallery
            key={`gallery-${product.id}`}
            images={product.images}
            productName={product.name}
          />

          <ProductPurchasePanel
            key={`purchase-${product.id}`}
            product={product}
          />
        </div>

        <ProductInformation product={product} />
      </Container>

      {relatedProducts.length > 0 && (
        <section
          className={styles["related-products"]}
          aria-labelledby="related-products-title"
        >
          <Container>
            <div className={styles["related-header"]}>
              <p>Continue exploring</p>

              <h2 id="related-products-title">You may also like</h2>
            </div>

            <ProductGrid products={relatedProducts} />
          </Container>
        </section>
      )}
    </div>
  );
};

export default ProductPage;
