import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2 className={styles.heading}>Contact</h2>

        <div className={styles.contactGrid}>
          <div className={styles.contactCard}>
            <span className={styles.label}>Phone</span>

            <a href="tel:+74993506604" className={styles.value}>
              +7 (499) 350-66-04
            </a>
          </div>

          <div className={styles.contactCard}>
            <span className={styles.label}>Socials</span>

            <div className={styles.socials}>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="18"
                    cy="6"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </a>

              <a
                href="https://www.whatsapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.2-.6.8-.8.9-.3.2-.6.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3.2-.4.5-.9.1-.2 0-.4 0-.5l-.8-1.9c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4s-1 1-1 2.3 1 2.6 1.1 2.8a10 10 0 0 0 4 3.5c1.9.8 2.3.7 2.8.6.4 0 1.4-.6 1.6-1.2s.2-1.1.2-1.2-.2-.2-.4-.3Z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.contactCard}>
            <span className={styles.label}>Address</span>

            <address className={styles.value}>
              Dubininskaya Ulitsa, 96, Moscow,
              Russia, 115093
            </address>
          </div>

          <div className={styles.contactCard}>
            <span className={styles.label}>Working Hours</span>

            <span className={styles.value}>24 hours a day</span>
          </div>
        </div>

        <div className={styles.mapWrapper}>
          <iframe
            title="Garden Shop location on the map"
            src="https://maps.google.com/maps?q=Dubininskaya%20Ulitsa%2096%20Moscow&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </footer>
  );
}
