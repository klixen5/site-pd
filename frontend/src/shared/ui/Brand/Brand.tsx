import brandLogo from '../../assets/icons/brand.svg'
import styles from './Brand.module.css'


export function Brand() {
  return (
    <div className={styles.container}>
      <img 
        src={brandLogo}
        className={styles.brandMark} 
        alt="" 
      />
      <div className={styles.brand}>
        <p className={styles.name}>Охрана труда</p>
        <p className={styles.university}>Московский Политех</p>
      </div>
    </div>
  );
}