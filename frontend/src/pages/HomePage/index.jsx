import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import CategoryCard from '../../components/CategoryCard';
import ProductCard from '../../components/ProductCard';
import DiscountForm from '../../components/DiscountForm';

import { api } from '../../services/api';
import heroImage from '../../assets/images/hero-garden.png';

import styles from './HomePage.module.css';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [categoriesData, productsData] =
          await Promise.all([
            api.getCategories(),
            api.getProducts(),
          ]);

        if (active) {
          setCategories(categoriesData);
          setProducts(productsData);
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

    loadData();

    return () => {
      active = false;
    };
  }, []);

  const discountedProducts = products
    .filter(
      (product) =>
        product.discont_price != null &&
        Number(product.discont_price) < Number(product.price)
    )
    .slice(0, 4);

  return (
    <main>
      {/* Main banner */}
        <section className={styles.hero}>
          <img
            src={heroImage}
            alt=""
            className={styles.heroImage}
            aria-hidden="true"
          />

          <div className={styles.heroOverlay} />

          <div className={`container ${styles.heroContainer}`}>
            <div className={styles.heroContent}>
              <h1>
                Amazing Discounts
                <br />
                on Garden Products!
              </h1>

              <Link
                to="/sales"
                className={styles.heroButton}
              >
                Check out
              </Link>
            </div>
          </div>
        </section>

      <div className="container">
        {/* Categories */}
        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <h2>Categories</h2>

            <div className={styles.headingLine} />

            <Link
              to="/categories"
              className={styles.viewAll}
            >
              All categories
            </Link>
          </div>

          {loading ? (
            <p>Loading categories...</p>
          ) : error ? (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          ) : (
            <div className={styles.categoriesGrid}>
              {categories.slice(0, 4).map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                />
              ))}
            </div>
          )}
        </section>

        {/* Discount form */}
        <DiscountForm />

        {/* Sale products */}
        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <h2>Sale</h2>

            <div className={styles.headingLine} />

            <Link
              to="/sales"
              className={styles.viewAll}
            >
              All sales
            </Link>
          </div>

          {loading ? (
            <p>Loading products...</p>
          ) : error ? (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          ) : discountedProducts.length === 0 ? (
            <p>No discounted products available.</p>
          ) : (
            <div className={styles.productsGrid}>
              {discountedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
