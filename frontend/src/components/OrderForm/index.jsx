import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { api } from '../../services/api';
import styles from './OrderForm.module.css';

export default function OrderForm({
  items,
  totalQuantity,
  totalPrice,
  onSuccess,
}) {
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      email: '',
    },
  });

  const formatPrice = (price) =>
    `$${Number(price).toFixed(2)}`;

  const onSubmit = async (formData) => {
    setServerError('');

    const orderData = {
      ...formData,
      items: items.map((item) => ({
        id: item.id,
        title: item.title,
        quantity: item.quantity,
        price:
          item.discont_price != null &&
          Number(item.discont_price) < Number(item.price)
            ? Number(item.discont_price)
            : Number(item.price),
      })),
      totalQuantity,
      totalPrice: Number(totalPrice.toFixed(2)),
    };

    try {
      const response = await api.sendOrder(orderData);

      if (response.status !== 'OK') {
        throw new Error(
          response.message || 'Failed to submit order'
        );
      }

      onSuccess();
    } catch (error) {
      setServerError(
        error.message || 'Something went wrong'
      );
    }
  };

  return (
    <section className={styles.orderDetails}>
      <h2 className={styles.heading}>Order details</h2>

      <div className={styles.summary}>
        <p className={styles.itemCount}>
          {totalQuantity}{' '}
          {totalQuantity === 1 ? 'item' : 'items'}
        </p>

        <div className={styles.totalRow}>
          <span>Total</span>

          <strong>{formatPrice(totalPrice)}</strong>
        </div>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className={styles.field}>
          <input
            type="text"
            placeholder="Name"
            aria-label="Name"
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            {...register('name', {
              required: 'Please enter your name',
              minLength: {
                value: 2,
                message: 'Name must contain at least 2 characters',
              },
            })}
          />

          {errors.name && (
            <p className={styles.error}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <input
            type="tel"
            placeholder="Phone number"
            aria-label="Phone number"
            aria-invalid={Boolean(errors.phone)}
            autoComplete="tel"
            {...register('phone', {
              required: 'Please enter your phone number',
              pattern: {
                value: /^\+?[\d\s()-]{7,20}$/,
                message: 'Enter a valid phone number',
              },
            })}
          />

          {errors.phone && (
            <p className={styles.error}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <input
            type="email"
            placeholder="Email"
            aria-label="Email"
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            {...register('email', {
              required: 'Please enter your email',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email',
              },
            })}
          />

          {errors.email && (
            <p className={styles.error}>
              {errors.email.message}
            </p>
          )}
        </div>

        {serverError && (
          <p className={styles.serverError} role="alert">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isSubmitting || items.length === 0}
        >
          {isSubmitting ? 'Sending...' : 'Order'}
        </button>
      </form>
    </section>
  );
}