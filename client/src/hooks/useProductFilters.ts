import { useMemo } from "react";
import { useSearchParams } from "react-router";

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

export const useProductFilters = () => {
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

  const searchTerm = searchParams.get("search")?.trim() ?? "";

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

  const clearSearch = () => {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.delete("search");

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

  const productsQueryString = useMemo(() => {
    const params = new URLSearchParams();

    if (category !== "all") {
      params.set("category", category);
    }

    if (sortBy !== "featured") {
      params.set("sort", sortBy);
    }

    if (isNewOnly) {
      params.set("new", "true");
    }

    if (searchTerm) {
      params.set("search", searchTerm);
    }

    selectedSizes.forEach((size) => {
      params.append("size", size);
    });

    selectedColors.forEach((color) => {
      params.append("color", color);
    });

    selectedLines.forEach((line) => {
      params.append("line", line);
    });

    return params.toString();
  }, [
    category,
    sortBy,
    isNewOnly,
    searchTerm,
    selectedSizes,
    selectedColors,
    selectedLines,
  ]);

  const filterOptionsQueryString = useMemo(() => {
    const params = new URLSearchParams();

    if (category !== "all") {
      params.set("category", category);
    }

    if (isNewOnly) {
      params.set("new", "true");
    }

    if (searchTerm) {
      params.set("search", searchTerm);
    }

    return params.toString();
  }, [category, isNewOnly, searchTerm]);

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
    searchTerm,
    activeFilterCount,

    productsQueryString,
    filterOptionsQueryString,

    setCategory,
    setSortBy,
    setNewOnly,
    clearSearch,

    toggleSize: (size: string) => updateMultiValue("size", size),

    toggleColor: (color: string) => updateMultiValue("color", color),

    toggleLine: (line: string) => updateMultiValue("line", line),

    clearAllFilters,
  };
};
