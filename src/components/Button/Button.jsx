import styles from './Button.module.css'

export default function Button({
  children,
  variant = 'gradient',
  size = '',
  className = '',
  as: Tag = 'button',
  ...props
}) {
  return (
    <Tag
      className={`${styles.btn} ${styles[variant]} ${size ? styles[size] : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
