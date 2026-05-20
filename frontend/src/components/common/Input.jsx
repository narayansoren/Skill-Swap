import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  className = '',
  inputClassName = '',
  ...props
}, ref) => {
  return (
    <div className={`w-full ${className}`}>
      {label && <label className="label">{label}</label>}
      <div className="relative">
        {Icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            <Icon size={16} />
          </span>
        )}
        <input
          ref={ref}
          className={`input ${Icon ? 'pl-9' : ''} ${error ? 'input-error' : ''} ${inputClassName}`}
          {...props}
        />
      </div>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
