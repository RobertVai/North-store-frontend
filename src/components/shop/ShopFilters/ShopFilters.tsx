import type { ProductColor } from "../../../types/product";
import styles from "./ShopFilters.module.css";

type ShopFiltersProps = {
  sizes: string[];
  colors: ProductColor[];
  lines: string[];

  selectedSizes: string[];
  selectedColors: string[];
  selectedLines: string[];

  onToggleSize: (size: string) => void;
  onToggleColor: (color: string) => void;
  onToggleLine: (line: string) => void;

  onClear: () => void;
  hasActiveFilters: boolean;
};

const ShopFilters = ({
  sizes,
  colors,
  lines,
  selectedSizes,
  selectedColors,
  selectedLines,
  onToggleSize,
  onToggleColor,
  onToggleLine,
  onClear,
  hasActiveFilters,
}: ShopFiltersProps) => {
  return (
    <div className={styles["shop-filters"]}>
      <div className={styles["filters-heading"]}>
        <h2>Filters</h2>

        {hasActiveFilters && (
          <button
            className={styles["clear-button"]}
            type="button"
            onClick={onClear}
          >
            Clear all
          </button>
        )}
      </div>

      <fieldset className={styles["filter-group"]}>
        <legend className={styles["filter-title"]}>Size</legend>

        <div className={styles["size-grid"]}>
          {sizes.map((size) => (
            <label className={styles["size-option"]} key={size}>
              <input
                type="checkbox"
                checked={selectedSizes.includes(size)}
                onChange={() => onToggleSize(size)}
              />

              <span>{size}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles["filter-group"]}>
        <legend className={styles["filter-title"]}>Color</legend>

        <div className={styles["option-list"]}>
          {colors.map((color) => (
            <label className={styles["filter-option"]} key={color.name}>
              <input
                type="checkbox"
                checked={selectedColors.includes(color.name)}
                onChange={() => onToggleColor(color.name)}
              />

              <span
                className={styles["color-swatch"]}
                style={{
                  backgroundColor: color.hex,
                }}
                aria-hidden="true"
              />

              <span>{color.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles["filter-group"]}>
        <legend className={styles["filter-title"]}>Line</legend>

        <div className={styles["option-list"]}>
          {lines.map((line) => (
            <label className={styles["filter-option"]} key={line}>
              <input
                type="checkbox"
                checked={selectedLines.includes(line)}
                onChange={() => onToggleLine(line)}
              />

              <span>{line}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
};

export default ShopFilters;
