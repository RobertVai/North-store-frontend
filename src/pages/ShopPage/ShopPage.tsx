import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import Container from "../../components/common/Container/Container";
import ProductGrid from "../../components/product/ProductGrid/ProductGrid";
import ShopFilters from "../../components/shop/ShopFilters/ShopFilters";
import { products } from "../../data/products";
import {
  type ProductSort,
  type ShopCategory,
  useProductFilters,
} from "../../hooks/useProductFilters";
import styles from "./ShopPage.module.css";

const categories: {
  label: string;
  value: ShopCategory;
}[] = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Sneakers",
    value: "sneakers",
  },
  {
    label: "Clothing",
    value: "clothing",
  },
  {
    label: "Accessories",
    value: "accessories",
  },
];

const ShopPage = () => {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const {
    category,
    sortBy,

    selectedSizes,
    selectedColors,
    selectedLines,

    isNewOnly,
    activeFilterCount,

    filteredProducts,
    filterOptions,

    setCategory,
    setSortBy,
    setNewOnly,

    toggleSize,
    toggleColor,
    toggleLine,

    clearAllFilters,
  } = useProductFilters(products);

  const hasActiveFilters = activeFilterCount > 0;

  const pageTitle = isNewOnly ? "New arrivals" : "Shop";

  return (
    <section className={styles["shop-page"]}>
      <Container>
        <header className={styles["shop-header"]}>
          <p className={styles["shop-eyebrow"]}>Collection / 26</p>

          <div className={styles["heading-row"]}>
            <h1>{pageTitle}</h1>

            <span>
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"}
            </span>
          </div>
        </header>

        <nav
          className={styles["category-navigation"]}
          aria-label="Shop categories"
        >
          <ul className={styles["category-list"]}>
            {categories.map((categoryItem) => (
              <li key={categoryItem.value}>
                <button
                  className={`${styles["category-button"]} ${
                    category === categoryItem.value
                      ? styles["category-button-active"]
                      : ""
                  }`}
                  type="button"
                  aria-pressed={category === categoryItem.value}
                  onClick={() => setCategory(categoryItem.value)}
                >
                  {categoryItem.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {isNewOnly && (
          <div className={styles["active-collection"]}>
            <span>New arrivals</span>

            <button
              type="button"
              aria-label="Remove new arrivals filter"
              onClick={() => setNewOnly(false)}
            >
              <X aria-hidden="true" />
            </button>
          </div>
        )}

        <div className={styles["shop-toolbar"]}>
          <div className={styles["toolbar-left"]}>
            <button
              className={styles["mobile-filter-button"]}
              type="button"
              aria-expanded={isMobileFiltersOpen}
              aria-controls="mobile-shop-filters"
              onClick={() =>
                setIsMobileFiltersOpen((previousState) => !previousState)
              }
            >
              <SlidersHorizontal aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && <span>{activeFilterCount}</span>}
            </button>

            <p className={styles["results-count"]}>
              {filteredProducts.length} results
            </p>
          </div>

          <div className={styles["sort-control"]}>
            <label htmlFor="shop-sort">Sort by</label>

            <select
              id="shop-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as ProductSort)}
            >
              <option value="featured">Featured</option>

              <option value="newest">Newest</option>

              <option value="price-low">Price: low to high</option>

              <option value="price-high">Price: high to low</option>
            </select>
          </div>
        </div>

        {isMobileFiltersOpen && (
          <div className={styles["mobile-filters"]} id="mobile-shop-filters">
            <ShopFilters
              sizes={filterOptions.sizes}
              colors={filterOptions.colors}
              lines={filterOptions.lines}
              selectedSizes={selectedSizes}
              selectedColors={selectedColors}
              selectedLines={selectedLines}
              onToggleSize={toggleSize}
              onToggleColor={toggleColor}
              onToggleLine={toggleLine}
              onClear={clearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        )}

        <div className={styles["shop-content"]}>
          <aside
            className={styles["desktop-filters"]}
            aria-label="Product filters"
          >
            <ShopFilters
              sizes={filterOptions.sizes}
              colors={filterOptions.colors}
              lines={filterOptions.lines}
              selectedSizes={selectedSizes}
              selectedColors={selectedColors}
              selectedLines={selectedLines}
              onToggleSize={toggleSize}
              onToggleColor={toggleColor}
              onToggleLine={toggleLine}
              onClear={clearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </aside>

          <div className={styles["products-content"]}>
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} columns={3} />
            ) : (
              <div className={styles["empty-state"]}>
                <h2>No products found</h2>

                <p>Try changing or removing some of your filters.</p>

                <button type="button" onClick={clearAllFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ShopPage;
