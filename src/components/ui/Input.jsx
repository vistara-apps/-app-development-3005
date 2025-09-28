import { clsx } from 'clsx'

const Input = ({ label, className, ...props }) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-dark-text-secondary">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full px-3 py-2 bg-dark-surface border border-gray-700 rounded-md text-dark-text-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          className
        )}
        {...props}
      />
    </div>
  )
}

export default Input