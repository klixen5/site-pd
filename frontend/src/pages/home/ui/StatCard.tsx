import styles from './StatCard.module.css'


interface StatCardProps {
  count: number
  label: string
}

export function StatCard({ count, label }: StatCardProps) {
  return (
    <div className={styles.statCard}>
      <div className={styles.count}>{count}</div>
      <p className={styles.label}>{label}</p>
    </div>
  )
}