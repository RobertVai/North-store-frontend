import styles from "./ProductGallery.module.css";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const mainImage = images[0] ?? "/images/product-placeholder.svg";

  return (
    <div className={styles["product-gallery"]}>
      <div className={styles["main-image-wrapper"]}>
        <img
          className={styles["main-image"]}
          src={mainImage}
          alt={productName}
        />
      </div>
    </div>
  );
};

export default ProductGallery;
