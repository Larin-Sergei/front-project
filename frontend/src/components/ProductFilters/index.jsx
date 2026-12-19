import styles from './ProductFilters.module.css';

export default function ProductFilters({
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  discountedOnly,
  onDiscountedChange,
  sortBy,
  onSortChange,
  showDiscountFilter = true,
}) {
  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <label className={styles.label} htmlFor="min-price">
          Price
        </label>

        <input
          id="min-price"
          type="number"
          min="0"
          placeholder="from"
          value={minPrice}
          onChange={(event) =>
            onMinPriceChange(event.target.value)
          }
          className={styles.priceInput}
        />

        <input
          type="number"
          min="0"
          placeholder="to"
          aria-label="Maximum price"
          value={maxPrice}
          onChange={(event) =>
            onMaxPriceChange(event.target.value)
          }
          className={styles.priceInput}
        />
      </div>

      {showDiscountFilter && (
        <label className={styles.discountGroup}>
          <span>Discounted items</span>

          <input
            type="checkbox"
            checked={discountedOnly}
            onChange={(event) =>
              onDiscountedChange(event.target.checked)
            }
            className={styles.checkbox}
          />
        </label>
      )}

      <div className={styles.filterGroup}>
        <label className={styles.label} htmlFor="sort-by">
          Sorted
        </label>

        <select
          id="sort-by"
          value={sortBy}
          onChange={(event) =>
            onSortChange(event.target.value)
          }
          className={styles.select}
        >
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="price-desc">price: high-low</option>
          <option value="price-asc">price: low-high</option>
        </select>
      </div>
    </div>
  );
}
