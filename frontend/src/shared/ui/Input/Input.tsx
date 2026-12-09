import { useId } from 'react'
import type { ComponentPropsWithRef } from 'react'
import styles from './Input.module.css'


interface InputProps extends ComponentPropsWithRef<'input'> {
  label?: string
  error?: string
}

export function Input({ label, error, className, ...props }: InputProps) {
  const id = useId()

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input
        {...props}
        id={id}
        className={[styles.input, className].filter(Boolean).join(' ')}
      />
    </div>
  )
}