
import { Link } from 'react-router-dom';

import { getImageUrl } from '../../services/api';
import styles from './CategoryCard.module.css';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/categories/${category.id}`}
      className={styles.card}
    >
      <div className={styles.imageWrapper}>
        <img
          src={getImageUrl(category.image)}
          alt={category.title}
          loading="lazy"
        />
      </div>

      <h3 className={styles.title}>
        {category.title}
      </h3>
    </Link>
  );
}
