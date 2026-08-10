import { useMemo } from "react";
import { useSearchParams } from "react-router";
import type { Product, ProductColor } from "../types/product";

export type ShopCategory = "all" | "sneakers" | "clothing" | "accessories";

export type ProductSort = "featured" | "newest" | "price-low" | "price-high";

const validCategories: ShopCategory[] = [
  "all",
  "sneakers",
  "clothing",
  "accessories",
];

const validSortOptions: ProductSort[] = [
  "featured",
  "newest",
  "price-low",
  "price-high",
];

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

export const useProductFilters = (products: Product[]) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get("category");

  const category: ShopCategory =
    categoryParam && validCategories.includes(categoryParam as ShopCategory)
      ? (categoryParam as ShopCategory)
      : "all";

  const sortParam = searchParams.get("sort");

  const sortBy: ProductSort =
    sortParam && validSortOptions.includes(sortParam as ProductSort)
      ? (sortParam as ProductSort)
      : "featured";

  const selectedSizes = searchParams.getAll("size");
  const selectedColors = searchParams.getAll("color");
  const selectedLines = searchParams.getAll("line");

  const isNewOnly = searchParams.get("new") === "true";

  const updateSearchParams = (nextParams: URLSearchParams) => {
    setSearchParams(nextParams, {
      replace: true,
      state: {
        preventScrollToTop: true,
      },
    });
  };

  const updateMultiValue = (key: "size" | "color" | "line", value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    const currentValues = nextParams.getAll(key);

    nextParams.delete(key);

    if (currentValues.includes(value)) {
      currentValues
        .filter((currentValue) => currentValue !== value)
        .forEach((currentValue) => {
          nextParams.append(key, currentValue);
        });
    } else {
      [...currentValues, value].forEach((currentValue) => {
        nextParams.append(key, currentValue);
      });
    }

    updateSearchParams(nextParams);
  };

  const setCategory = (nextCategory: ShopCategory) => {
    const nextParams = new URLSearchParams(searchParams);

    if (nextCategory === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", nextCategory);
    }

    nextParams.delete("size");

    updateSearchParams(nextParams);
  };

  const setSortBy = (nextSort: ProductSort) => {
    const nextParams = new URLSearchParams(searchParams);

    if (nextSort === "featured") {
      nextParams.delete("sort");
    } else {
      nextParams.set("sort", nextSort);
    }

    updateSearchParams(nextParams);
  };

  const setNewOnly = (value: boolean) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set("new", "true");
    } else {
      nextParams.delete("new");
    }

    updateSearchParams(nextParams);
  };

  const clearAllFilters = () => {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.delete("category");
    nextParams.delete("size");
    nextParams.delete("color");
    nextParams.delete("line");
    nextParams.delete("new");

    updateSearchParams(nextParams);
  };

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category.toLowerCase() === category;

      const matchesSize =
        selectedSizes.length === 0 ||
        selectedSizes.some((size) => product.sizes.includes(size));

      const matchesColor =
        selectedColors.length === 0 ||
        product.colors.some((color) => selectedColors.includes(color.name));

      const matchesLine =
        selectedLines.length === 0 || selectedLines.includes(product.line);

      const matchesNew = !isNewOnly || product.isNew === true;

      return (
        matchesCategory &&
        matchesSize &&
        matchesColor &&
        matchesLine &&
        matchesNew
      );
    });

    if (sortBy === "newest") {
      return [...result].sort(
        (firstProduct, secondProduct) =>
          new Date(secondProduct.createdAt).getTime() -
          new Date(firstProduct.createdAt).getTime(),
      );
    }

    if (sortBy === "price-low") {
      return [...result].sort(
        (firstProduct, secondProduct) =>
          firstProduct.price - secondProduct.price,
      );
    }

    if (sortBy === "price-high") {
      return [...result].sort(
        (firstProduct, secondProduct) =>
          secondProduct.price - firstProduct.price,
      );
    }

    return result;
  }, [
    products,
    category,
    selectedSizes,
    selectedColors,
    selectedLines,
    isNewOnly,
    sortBy,
  ]);

  const filterOptions = useMemo(() => {
    const relevantProducts = products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category.toLowerCase() === category;

      const matchesNew = !isNewOnly || product.isNew === true;

      return matchesCategory && matchesNew;
    });

    const sizes = Array.from(
      new Set(relevantProducts.flatMap((product) => product.sizes)),
    ).sort(
      (firstSize, secondSize) =>
        sizeOrder.indexOf(firstSize) - sizeOrder.indexOf(secondSize),
    );

    const colorsMap = new Map<string, ProductColor>();

    relevantProducts.forEach((product) => {
      product.colors.forEach((color) => {
        colorsMap.set(color.name, color);
      });
    });

    const colors = Array.from(colorsMap.values()).sort(
      (firstColor, secondColor) =>
        firstColor.name.localeCompare(secondColor.name),
    );

    const lines = Array.from(
      new Set(relevantProducts.map((product) => product.line)),
    ).sort();

    return {
      sizes,
      colors,
      lines,
    };
  }, [products, category, isNewOnly]);

  const activeFilterCount =
    selectedSizes.length +
    selectedColors.length +
    selectedLines.length +
    (isNewOnly ? 1 : 0);

  return {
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

    toggleSize: (size: string) => updateMultiValue("size", size),

    toggleColor: (color: string) => updateMultiValue("color", color),

    toggleLine: (line: string) => updateMultiValue("line", line),

    clearAllFilters,
  };
};
