import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { useNavigate } from "react-router";
import { paths } from "../../../router/paths";
import Container from "../../common/Container/Container";
import styles from "./SearchPanel.module.css";

type SearchPanelProps = {
  isOpen: boolean;
  onClose: () => void;
};

const suggestedSearches = ["Runner", "Hoodie", "Black", "Transit"];

const SearchPanel = ({ isOpen, onClose }: SearchPanelProps) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.classList.add("search-open");
    document.addEventListener("keydown", handleKeyDown);

    inputRef.current?.focus();

    return () => {
      document.body.classList.remove("search-open");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const runSearch = (value: string) => {
    const normalizedSearch = value.trim();

    if (!normalizedSearch) {
      inputRef.current?.focus();
      return;
    }

    const searchParams = new URLSearchParams({
      search: normalizedSearch,
    });

    navigate(`${paths.shop.root}?${searchParams.toString()}`);
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSearch(searchValue);
  };

  return (
    <div className={styles["search-layer"]}>
      <button
        className={styles["search-backdrop"]}
        type="button"
        aria-label="Close search"
        onClick={onClose}
      />

      <section
        className={styles["search-panel"]}
        id="site-search"
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-search-title"
      >
        <Container>
          <div className={styles["search-heading"]}>
            <div>
              <p>NØRTH / Catalog</p>
              <h2 id="site-search-title">Search</h2>
            </div>

            <button
              className={styles["close-button"]}
              type="button"
              aria-label="Close search"
              onClick={onClose}
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <form className={styles["search-form"]} onSubmit={handleSubmit}>
            <Search aria-hidden="true" />

            <label className={styles["visually-hidden"]} htmlFor="site-search-input">
              Search products
            </label>

            <input
              ref={inputRef}
              id="site-search-input"
              name="search"
              type="search"
              value={searchValue}
              maxLength={100}
              autoComplete="off"
              placeholder="Search products"
              onChange={(event) => setSearchValue(event.target.value)}
            />

            <button type="submit" disabled={!searchValue.trim()}>
              <span>Search</span>
              <ArrowRight aria-hidden="true" />
            </button>
          </form>

          <div className={styles["search-suggestions"]}>
            <p>Suggested searches</p>

            <ul>
              {suggestedSearches.map((suggestion) => (
                <li key={suggestion}>
                  <button type="button" onClick={() => runSearch(suggestion)}>
                    {suggestion}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default SearchPanel;
