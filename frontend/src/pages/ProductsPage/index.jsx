import ProductCatalog from '../../components/ProductCatalog';
import styles from './ProductsPage.module.css';

export default function ProductsPage() {
  return (
    <div className={styles.page}>
      <ProductCatalog title="All products" />
    </div>
  );
}