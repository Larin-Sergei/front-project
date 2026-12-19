import ProductCard from '../ProductCard';
import styles from './ProductList.module.css';

export default function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No products found.</p>
        <p>Try changing your filters.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}