import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import QuantitySelector from '../QuantitySelector';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../../store/cartSlice';
import { getImageUrl } from '../../services/api';

import styles from './CartItem.module.css';

export default function CartItem({ product }) {
  const dispatch = useDispatch();

  const originalPrice = Number(product.price);
  const discountPrice = Number(product.discont_price);

  const hasDiscount =
    product.discont_price != null &&
    discountPrice < originalPrice;

  const currentPrice = hasDiscount
    ? discountPrice
    : originalPrice;

  const formatPrice = (value) =>
    `$${Number(value).toFixed(2)}`;

  return (
    <article className={styles.item}>
      <Link
        to={`/products/${product.id}`}
        className={styles.imageLink}
      >
        <img
          src={getImageUrl(product.image)}
          alt={product.title}
          className={styles.image}
        />
      </Link>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <Link
            to={`/products/${product.id}`}
            className={styles.title}
          >
            {product.title}
          </Link>

          <button
            type="button"
            className={styles.removeButton}
            onClick={() => dispatch(removeFromCart(product.id))}
            aria-label={`Remove ${product.title} from cart`}
          >
            ×
          </button>
        </div>

        <div className={styles.bottomRow}>
          <QuantitySelector
            quantity={product.quantity}
            onIncrease={() =>
              dispatch(increaseQuantity(product.id))
            }
            onDecrease={() =>
              dispatch(decreaseQuantity(product.id))
            }
          />

          <div className={styles.prices}>
            <span className={styles.currentPrice}>
              {formatPrice(currentPrice)}
            </span>

            {hasDiscount && (
              <span className={styles.oldPrice}>
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
