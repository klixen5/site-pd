import styles from './GuestFooter.module.css'


export function GuestFooter() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>@ 2026 Московский Политех</p>
      <a href="#" className={styles.contacts}>
        Контакты
      </a>
    </footer>
  );
}