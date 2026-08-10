import { useState } from "react";
import styles from "./ProductGallery.module.css";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const selectedImage = images[selectedImageIndex];

  return (
    <div className={styles["product-gallery"]}>
      <div className={styles["main-image-wrapper"]}>
        <img
          className={styles["main-image"]}
          src={selectedImage}
          alt={`${productName} product view ${selectedImageIndex + 1}`}
        />
      </div>

      {images.length > 1 && (
        <div
          className={styles["thumbnail-list"]}
          aria-label={`${productName} image gallery`}
        >
          {images.map((image, index) => (
            <button
              className={`${styles["thumbnail-button"]} ${
                selectedImageIndex === index
                  ? styles["thumbnail-button-active"]
                  : ""
              }`}
              key={`${image}-${index}`}
              type="button"
              aria-label={`View image ${index + 1} of ${productName}`}
              aria-pressed={selectedImageIndex === index}
              onClick={() => setSelectedImageIndex(index)}
            >
              <img src={image} alt="" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
