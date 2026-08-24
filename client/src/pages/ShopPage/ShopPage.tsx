import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import Container from "../../components/common/Container/Container";
import ProductGrid from "../../components/product/ProductGrid/ProductGrid";
import ShopFilters from "../../components/shop/ShopFilters/ShopFilters";

import { useProductsQuery } from "../../hooks/queries/useProductsQuery";

import {
  type ProductSort,
  type ShopCategory,
  useProductFilters,
} from "../../hooks/useProductFilters";

import type { ProductColor } from "../../types/product";

import styles from "./ShopPage.module.css";

const categories: {
  label: string;
  value: ShopCategory;
}[] = [
  {
    label: "Shop all",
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

const categoryTitles: Record<ShopCategory, string> = {
  all: "Shop",
  sneakers: "Sneakers",
  clothing: "Clothing",
  accessories: "Accessories",
};

const sizeOrder = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "One Size",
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
    searchTerm,
    activeFilterCount,

    productsQueryString,
    filterOptionsQueryString,

    setCategory,
    setSortBy,
    setNewOnly,
    clearSearch,

    toggleSize,
    toggleColor,
    toggleLine,

    clearAllFilters,
  } = useProductFilters();

  const productsQuery = useProductsQuery(productsQueryString);

  const filterOptionsQuery = useProductsQuery(filterOptionsQueryString);

  const products = productsQuery.data ?? [];

  const filterSourceProducts = filterOptionsQuery.data ?? products;

  const filterOptions = useMemo(() => {
    const sizes = Array.from(
      new Set(filterSourceProducts.flatMap((product) => product.sizes)),
    ).sort((firstSize, secondSize) => {
      const firstIndex = sizeOrder.indexOf(firstSize);

      const secondIndex = sizeOrder.indexOf(secondSize);

      if (firstIndex === -1 && secondIndex === -1) {
        return firstSize.localeCompare(secondSize);
      }

      if (firstIndex === -1) {
        return 1;
      }

      if (secondIndex === -1) {
        return -1;
      }

      return firstIndex - secondIndex;
    });

    const colorsMap = new Map<string, ProductColor>();

    filterSourceProducts.forEach((product) => {
      product.colors.forEach((color) => {
        colorsMap.set(color.name, color);
      });
    });

    const colors = Array.from(colorsMap.values()).sort(
      (firstColor, secondColor) =>
        firstColor.name.localeCompare(secondColor.name),
    );

    const lines = Array.from(
      new Set(filterSourceProducts.map((product) => product.line)),
    ).sort();

    return {
      sizes,
      colors,
      lines,
    };
  }, [filterSourceProducts]);

  const hasActiveFilters = activeFilterCount > 0;

  const collectionCount = filterSourceProducts.length;

  const pageTitle = searchTerm ? "Search" : categoryTitles[category];

  return (
    <section className={styles["shop-page"]}>
      <Container>
        <header className={styles["shop-header"]}>
          <p className={styles["shop-eyebrow"]}>
            Collection / {collectionCount}
          </p>

          <div className={styles["heading-row"]}>
            <h1>{pageTitle}</h1>

            <span>
              {products.length} {products.length === 1 ? "piece" : "pieces"}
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

        {searchTerm && (
          <div className={styles["search-summary"]} aria-live="polite">
            <p>
              Results for <strong>“{searchTerm}”</strong>
            </p>

            <button type="button" onClick={clearSearch}>
              Clear search
              <X aria-hidden="true" />
            </button>
          </div>
        )}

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

            <p className={styles["results-count"]}>{products.length} results</p>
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
            {productsQuery.isPending ? (
              <div className={styles["empty-state"]}>
                <h2>Loading products</h2>

                <p>Loading the latest collection.</p>
              </div>
            ) : productsQuery.isError ? (
              <div className={styles["empty-state"]}>
                <h2>Unable to load products</h2>

                <p>
                  {productsQuery.error instanceof Error
                    ? productsQuery.error.message
                    : "Something went wrong while loading products."}
                </p>

                <button type="button" onClick={() => productsQuery.refetch()}>
                  Try again
                </button>
              </div>
            ) : products.length > 0 ? (
              <ProductGrid products={products} columns={3} />
            ) : (
              <div className={styles["empty-state"]}>
                <h2>No products found</h2>

                <p>
                  {searchTerm
                    ? `No products matched “${searchTerm}”. Try another search.`
                    : "Try changing or removing some of your filters."}
                </p>

                <button
                  type="button"
                  onClick={searchTerm ? clearSearch : clearAllFilters}
                >
                  {searchTerm ? "Clear search" : "Clear filters"}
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
