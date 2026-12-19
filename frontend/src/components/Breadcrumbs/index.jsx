import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.css';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav
      className={styles.breadcrumbs}
      aria-label="Breadcrumb"
    >
      <ol className={styles.list}>
        <li>
          <Link to="/" className={styles.link}>
            Main page
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className={styles.item}
            >
              <span
                className={styles.separator}
                aria-hidden="true"
              />

              {isLast || !item.path ? (
                <span
                  className={`${styles.link} ${styles.current}`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={styles.link}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
