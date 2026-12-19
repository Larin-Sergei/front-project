import { useEffect, useMemo, useState } from 'react';

import ProductFilters from '../ProductFilters';
import ProductList from '../ProductList';
import { api } from '../../services/api';
import Breadcrumbs from '../Breadcrumbs';
import styles from './ProductCatalog.module.css';

export default function ProductCatalog({
  title,
  categoryId = null,
  salesOnly = false,
}) {
  const [products, setProducts] = useState([]);
  const [categoryTitle, setCategoryTitle] = useState('');

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError('');
      setProducts([]);
      setCategoryTitle('');

      try {
        if (categoryId !== null) {
          const response = await api.getCategoryProducts(
            categoryId
          );

          if (active) {
            setProducts(response.data);
            setCategoryTitle(response.category.title);
          }
        } else {
          const response = await api.getProducts();

          if (active) {
            setProducts(response);
          }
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

    loadProducts();

    return () => {
      active = false;
    };
  }, [categoryId]);

  const filteredProducts = useMemo(() => {
    const hasDiscount = (product) =>
      product.discont_price != null &&
      Number(product.discont_price) <
        Number(product.price);

    const getCurrentPrice = (product) =>
      hasDiscount(product)
        ? Number(product.discont_price)
        : Number(product.price);

    let result = products.filter((product) => {
      const price = getCurrentPrice(product);

      if (
        (salesOnly || discountedOnly) &&
        !hasDiscount(product)
      ) {
        return false;
      }

      if (
        minPrice !== '' &&
        price < Number(minPrice)
      ) {
        return false;
      }

      if (
        maxPrice !== '' &&
        price > Number(maxPrice)
      ) {
        return false;
      }

      return true;
    });

    if (sortBy === 'newest') {
      result = [...result].sort((a, b) => {
        const aDate = Date.parse(a.createdAt || '');
        const bDate = Date.parse(b.createdAt || '');

        if (
          Number.isFinite(aDate) &&
          Number.isFinite(bDate) &&
          aDate !== bDate
        ) {
          return bDate - aDate;
        }

        return Number(b.id) - Number(a.id);
      });
    }

    if (sortBy === 'price-asc') {
      result = [...result].sort(
        (a, b) => getCurrentPrice(a) - getCurrentPrice(b)
      );
    }

    if (sortBy === 'price-desc') {
      result = [...result].sort(
        (a, b) => getCurrentPrice(b) - getCurrentPrice(a)
      );
    }

    return result;
  }, [
    products,
    minPrice,
    maxPrice,
    discountedOnly,
    sortBy,
    salesOnly,
  ]);

  const breadcrumbItems = categoryId !== null
  ? [
      { label: 'Categories', path: '/categories' },
      { label: categoryTitle || 'Category products' },
    ]
  : [
      { label: salesOnly ? 'All sales' : 'All products' },
    ];

  return (
    <main className={`container ${styles.catalog}`}>
      <Breadcrumbs items={breadcrumbItems} />

      <h1 className={styles.heading}>
        {categoryTitle || title}
      </h1>

      <ProductFilters
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}
        discountedOnly={discountedOnly}
        onDiscountedChange={setDiscountedOnly}
        sortBy={sortBy}
        onSortChange={setSortBy}
        showDiscountFilter={!salesOnly}
      />

      {loading ? (
        <p className={styles.message}>Loading products...</p>
      ) : error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </main>
  );
}
