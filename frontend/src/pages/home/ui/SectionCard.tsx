import { Link } from 'react-router'
import styles from './SectionCard.module.css'

interface SectionCard {
  icon: string
  title: string
  description: string
  linkText: string
  linkPath: string
}

export function SectionCard({ icon, title, description, linkText, linkPath }: SectionCard) {
  return (
    <div className={styles.section}>
      <header className={styles.header}>
        <img src={icon} alt="" />
        <h3 className={styles.title}>{title}</h3>
      </header>
      <p className={styles.desctription}>{description}</p>
      <Link className={styles.link} to={linkPath}>
        {linkText}
      </Link>
    </div>
  )
}
