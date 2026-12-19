import { useParams } from 'react-router-dom';

import ProductCatalog from '../../components/ProductCatalog';
import styles from './CategoryProductsPage.module.css';

export default function CategoryProductsPage() {
  const { id } = useParams();

  return (
    <div className={styles.page}>
      <ProductCatalog
        key={id}
        title="Category products"
        categoryId={id}
      />
    </div>
  );
}