import { useEffect, useState } from 'react';

import CategoryCard from '../../components/CategoryCard';
import { api } from '../../services/api';
import Breadcrumbs from '../../components/Breadcrumbs';
import styles from './CategoriesPage.module.css';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      try {
        const data = await api.getCategories();

        if (active) {
          setCategories(data);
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

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className={`container ${styles.page}`}>
      <Breadcrumbs
        items={[{ label: 'Categories' }]}/>

      <h1 className={styles.heading}>Categories</h1>

      {loading ? (
        <p>Loading categories...</p>
      ) : error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        <div className={styles.grid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>
      )}
    </main>
  );
}