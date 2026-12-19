import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <main className={`container ${styles.page}`}>
      <div
        className={styles.illustration}
        aria-label="404"
        role="img"
      >
        <span className={styles.digit}>4</span>

        <div className={styles.zero}>
          <span className={styles.leaf}>
            <svg
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M50 85C50 45 65 25 88 9"
                stroke="#1E751F"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M54 58C20 65 12 40 18 20C45 24 59 37 54 58Z"
                fill="#28A12C"
              />
              <path
                d="M62 39C60 12 78 6 94 8C94 30 81 40 62 39Z"
                fill="#6DCB6D"
              />
            </svg>
          </span>
        </div>

        <span className={styles.digit}>4</span>
      </div>

      <h1 className={styles.heading}>
        Page Not Found
      </h1>

      <p className={styles.description}>
        We're sorry, the page you requested could not be found.
        Please go back to the homepage.
      </p>

      <Link to="/" className={styles.homeButton}>
        Back to home
      </Link>
    </main>
  );
}
