
import styles from './QuantitySelector.module.css';

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
}) {
  return (
    <div
      className={styles.selector}
      role="group"
      aria-label="Product quantity"
    >
      <button
        type="button"
        className={styles.button}
        onClick={onDecrease}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <span className={styles.quantity}>
        {quantity}
      </span>

      <button
        type="button"
        className={styles.button}
        onClick={onIncrease}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
