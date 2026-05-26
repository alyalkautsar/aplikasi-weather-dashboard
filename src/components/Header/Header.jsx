import styles from './Header.module.css';

function Header({ city }) {
  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className={styles.header}>
      <h1 className={styles.city}>{city}</h1>
      <p className={styles.date}>{today}</p>
    </header>
  );
}

export default Header;
