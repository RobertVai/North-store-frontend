import type { Product } from "../../../types/product";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductGrid.module.css";

type ProductGridProps = {
  products: Product[];
  columns?: 3 | 4;
};

const ProductGrid = ({ products, columns = 4 }: ProductGridProps) => {
  const columnsClass =
    columns === 3 ? styles["three-columns"] : styles["four-columns"];

  return (
    <div className={`${styles["product-grid"]} ${columnsClass}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
