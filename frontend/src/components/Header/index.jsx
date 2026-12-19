import { NavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import logo from '../../assets/images/logo.png';
import styles from './Header.module.css';

const navigation = [
  { path: '/', label: 'Main Page' },
  { path: '/categories', label: 'Categories' },
  { path: '/products', label: 'All products' },
  { path: '/sales', label: 'All sales' },
];

export default function Header() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link
          to="/"
          className={styles.logo}
          aria-label="Garden Shop — Main Page"
        >
          <img src={logo} alt="Garden Shop" />
        </Link>

        <nav
          className={styles.navigation}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${
                  isActive ? styles.active : ''
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/cart"
          className={styles.cart}
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <svg
            viewBox="0 0 48 48"
            width="44"
            height="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M9 17h30l3 25H6l3-25Z" />
            <path d="M17 20v-8a7 7 0 0 1 14 0v8" />
          </svg>

          {cartCount > 0 && (
            <span className={styles.counter}>
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
