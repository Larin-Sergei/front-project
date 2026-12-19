import ProductCatalog from '../../components/ProductCatalog';
import styles from './SalesPage.module.css';

export default function SalesPage() {
  return (
    <div className={styles.page}>
      <ProductCatalog
        title="Discounted items"
        salesOnly
      />
    </div>
  );
}