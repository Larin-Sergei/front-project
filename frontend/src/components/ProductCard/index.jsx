import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { addToCart } from '../../store/cartSlice';
import { getImageUrl } from '../../services/api';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);

  const cartItem = useSelector((state) =>
    state.cart.items.find((item) => item.id === product.id)
  );

  const hasDiscount =
    product.discont_price != null &&
    Number(product.discont_price) < Number(product.price);

  const currentPrice = hasDiscount
    ? Number(product.discont_price)
    : Number(product.price);

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.price - product.discont_price) /
          product.price) * 100
      )
    : 0;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <article
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageWrapper}>
        <Link to={`/products/${product.id}`}>
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
        </Link>

        {hasDiscount && (
          <span className={styles.discount}>
            -{discountPercent}%
          </span>
        )}

        <button
          type="button"
          onClick={handleAddToCart}
          className={`${styles.addButton} ${
            cartItem ? styles.added : ''
          } ${isHovered ? styles.visible : ''}`}
        >
          {cartItem ? 'Added' : 'Add to cart'}
        </button>
      </div>

      <div className={styles.info}>
        <Link
          to={`/products/${product.id}`}
          className={styles.title}
        >
          {product.title}
        </Link>

        <div className={styles.prices}>
          <span className={styles.currentPrice}>
            ${currentPrice.toFixed(2).replace(/\.00$/, '')}
          </span>

          {hasDiscount && (
            <span className={styles.oldPrice}>
              ${Number(product.price)
                .toFixed(2)
                .replace(/\.00$/, '')}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
