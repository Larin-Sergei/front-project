import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import CartItem from '../../components/CartItem';
import OrderForm from '../../components/OrderForm';
import OrderSuccessModal from '../../components/OrderSuccessModal';

import { clearCart } from '../../store/cartSlice';
import styles from './CartPage.module.css';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const [showSuccessModal, setShowSuccessModal] =
    useState(false);

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce((total, item) => {
    const originalPrice = Number(item.price);
    const discountPrice = Number(item.discont_price);

    const hasDiscount =
      item.discont_price != null &&
      discountPrice < originalPrice;

    const currentPrice = hasDiscount
      ? discountPrice
      : originalPrice;

    return total + currentPrice * item.quantity;
  }, 0);

  const handleOrderSuccess = () => {
    dispatch(clearCart());
    setShowSuccessModal(true);
  };

  const closeModal = useCallback(() => {
    setShowSuccessModal(false);
  }, []);

  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.pageHeading}>
        <h1>Shopping cart</h1>

        <div className={styles.headingLine} />

        <Link
          to="/products"
          className={styles.backToStore}
        >
          Back to the store
        </Link>
      </div>

      {items.length === 0 ? (
        <div className={styles.emptyCart}>
          <p>
            Looks like you have no items in your basket
            currently.
          </p>

          <Link
            to="/products"
            className={styles.continueButton}
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className={styles.cartLayout}>
          <section
            className={styles.cartItems}
            aria-label="Cart items"
          >
            {items.map((product) => (
              <CartItem
                key={product.id}
                product={product}
              />
            ))}
          </section>

          <OrderForm
            items={items}
            totalQuantity={totalQuantity}
            totalPrice={totalPrice}
            onSuccess={handleOrderSuccess}
          />
        </div>
      )}

      {showSuccessModal && (
        <OrderSuccessModal onClose={closeModal} />
      )}
    </main>
  );
}