import { clsx } from 'clsx'

const Card = ({ children, variant = 'default', className, ...props }) => {
  const variants = {
    default: 'bg-dark-surface border border-gray-700',
    elevated: 'bg-dark-surface border border-gray-700 shadow-lg'
  }

  return (
    <div
      className={clsx(
        'rounded-lg p-6',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card