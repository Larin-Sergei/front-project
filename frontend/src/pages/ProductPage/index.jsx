import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import QuantitySelector from '../../components/QuantitySelector';
import { addToCartQuantity } from '../../store/cartSlice';
import { api, getImageUrl } from '../../services/api';
import Breadcrumbs from '../../components/Breadcrumbs';
import styles from './ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [descriptionExpanded, setDescriptionExpanded] =
    useState(false);

  const cartQuantity = useSelector((state) => {
    const item = state.cart.items.find(
      (cartItem) => cartItem.id === product?.id
    );

    return item?.quantity || 0;
  });

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      setLoading(true);
      setProduct(null);
      setError('');
      setQuantity(1);
      setDescriptionExpanded(false);

      try {
        const data = await api.getProduct(id);

        if (!data) {
          throw new Error('Product not found');
        }

        if (active) {
          setProduct(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className={`container ${styles.page}`}>
        <p className={styles.status}>
          Loading product...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className={`container ${styles.page}`}>
        <div className={styles.errorBox}>
          <h1>Product not found</h1>
          <p>{error || 'This product is unavailable.'}</p>

          <Link to="/products" className={styles.backButton}>
            Back to products
          </Link>
        </div>
      </main>
    );
  }

  const originalPrice = Number(product.price);
  const discountPrice = Number(product.discont_price);

  const hasDiscount =
    product.discont_price != null &&
    discountPrice < originalPrice;

  const currentPrice = hasDiscount
    ? discountPrice
    : originalPrice;

  const discountPercent = hasDiscount && originalPrice > 0
    ? Math.round(
        ((originalPrice - discountPrice) / originalPrice) * 100
      )
    : 0;

  const formatPrice = (price) =>
    `$${Number(price).toFixed(2).replace(/\.00$/, '')}`;

  const handleAddToCart = () => {
    dispatch(
      addToCartQuantity({
        product,
        quantity,
      })
    );
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const description = product.description || '';

  return (
    <main className={`container ${styles.page}`}>
      <Breadcrumbs
        items={[
          { label: 'All products', path: '/products' },
          { label: product.title },
        ]}
      />

      <div className={styles.productLayout}>
        <div className={styles.imageContainer}>
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className={styles.productImage}
          />
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>
            {product.title}
          </h1>

          <div className={styles.priceRow}>
            <span className={styles.currentPrice}>
              {formatPrice(currentPrice)}
            </span>

            {hasDiscount && (
              <>
                <span className={styles.oldPrice}>
                  {formatPrice(originalPrice)}
                </span>

                <span className={styles.discount}>
                  -{discountPercent}%
                </span>
              </>
            )}
          </div>

          <div className={styles.purchaseRow}>
            <QuantitySelector
              quantity={quantity}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
            />

            <button
              type="button"
              className={styles.addButton}
              onClick={handleAddToCart}
            >
              Add to cart
            </button>
          </div>

          {cartQuantity > 0 && (
            <p className={styles.cartMessage} role="status">
              {cartQuantity} item(s) in your cart.{' '}
              <Link to="/cart">View cart</Link>
            </p>
          )}

          <div className={styles.descriptionSection}>
            <h2>Description</h2>

            {description ? (
              <>
                <div
                  className={`${styles.description} ${
                    descriptionExpanded
                      ? styles.expanded
                      : ''
                  }`}
                >
                  {description}
                </div>

                {description.length > 350 && (
                  <button
                    type="button"
                    className={styles.readMore}
                    onClick={() =>
                      setDescriptionExpanded((prev) => !prev)
                    }
                  >
                    {descriptionExpanded
                      ? 'Read less'
                      : 'Read more'}
                  </button>
                )}
              </>
            ) : (
              <p className={styles.noDescription}>
                No description available.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
