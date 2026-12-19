import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { api } from '../../services/api';
import discountImage from '../../assets/images/discount-garden.png';

import styles from './DiscountForm.module.css';

export default function DiscountForm() {
  const [submitted, setSubmitted] = useState(false);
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

  const onSubmit = async (data) => {
    setServerError('');

    try {
      const response = await api.sendDiscountRequest(data);

      if (response.status !== 'OK') {
        throw new Error(
          response.message || 'Failed to send request'
        );
      }

      setSubmitted(true);
    } catch (error) {
      setServerError(
        error.message || 'Something went wrong'
      );
    }
  };

  return (
    <section className={styles.discountSection}>
      <h2 className={styles.heading}>
        5% off on the first order
      </h2>

      <div className={styles.content}>
        <div
          className={styles.illustration}
          aria-hidden="true"
        >
          <img
            src={discountImage}
            alt=""
            className={styles.discountImage}
          />
        </div>

        <div className={styles.formWrapper}>
          {submitted ? (
            <div
              className={styles.success}
              role="status"
            >
              Request Submitted
            </div>
          ) : (
            <form
              className={styles.form}
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  aria-label="Name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  {...register('name', {
                    required: 'Enter your name',
                    minLength: {
                      value: 2,
                      message: 'At least 2 characters',
                    },
                  })}
                />

                {errors.name && (
                  <p className={styles.error}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone number"
                  aria-label="Phone number"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  {...register('phone', {
                    required: 'Enter your phone number',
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

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  {...register('email', {
                    required: 'Enter your email',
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
                <p
                  className={styles.error}
                  role="alert"
                >
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? 'Sending...'
                  : 'Get a discount'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
