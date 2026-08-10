import { useEffect } from "react";
import { Link, useParams } from "react-router";
import Container from "../../components/common/Container/Container";
import ProductGallery from "../../components/product/ProductGallery/ProductGallery";
import ProductGrid from "../../components/product/ProductGrid/ProductGrid";
import ProductPurchasePanel from "../../components/product/ProductPurchasePanel/ProductPurchasePanel";
import { products } from "../../data/products";
import { paths } from "../../router/paths";
import styles from "./ProductPage.module.css";

const ProductPage = () => {
  const { slug } = useParams();

  const product = products.find(
    (currentProduct) => currentProduct.slug === slug,
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [slug]);

  if (!product) {
    return (
      <Container>
        <div className={styles["product-not-found"]}>
          <p>NØRTH</p>

          <h1>Product not found</h1>

          <Link to={paths.shop.root}>Return to shop</Link>
        </div>
      </Container>
    );
  }

  const relatedProducts = products
    .filter(
      (relatedProduct) =>
        relatedProduct.id !== product.id &&
        relatedProduct.category === product.category,
    )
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
          <ProductGallery images={product.images} productName={product.name} />

          <ProductPurchasePanel product={product} />
        </div>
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
